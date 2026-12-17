import { randomUUID } from 'node:crypto'
import type { ContactMessageDto } from '../../../shared/types/dto'
import type { ContactInput } from '../../../shared/schemas/contact'
import { notFound, tooManyRequests } from '../../core/errors'
import { useMailer, type Mailer } from '../../core/mailer'
import { createRateLimiter, type RateLimiter } from '../../core/rate-limit'
import type { MessageRow, NewMessageRow } from '../../database/schema'
import { createContactRepository } from './contact.repository'

export function toContactMessageDto(row: MessageRow): ContactMessageDto {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    locale: row.locale,
    createdAt: row.createdAt,
    readAt: row.readAt,
  }
}

export interface ContactRepositoryPort {
  insert(values: NewMessageRow): Promise<MessageRow>
  list(limit?: number): Promise<MessageRow[]>
  findById(id: string): Promise<MessageRow | undefined>
  setReadAt(id: string, readAt: string | null): Promise<MessageRow | undefined>
}

export interface ContactServiceDeps {
  repository: ContactRepositoryPort
  mailer: Mailer
  rateLimiter: RateLimiter
  notifyEmail: string
  newId?: () => string
  now?: () => Date
}

export interface ContactService {
  submit(input: ContactInput, meta: { ip?: string }): Promise<ContactMessageDto>
  list(limit?: number): Promise<ContactMessageDto[]>
  setRead(id: string, read: boolean): Promise<ContactMessageDto>
}

export function createContactService(deps: ContactServiceDeps): ContactService {
  const newId = deps.newId ?? randomUUID
  const now = deps.now ?? (() => new Date())

  return {
    async submit(input, meta) {
      const limit = deps.rateLimiter.check(meta.ip?.trim() || 'unknown')
      if (!limit.allowed) {
        throw tooManyRequests('Too many messages sent. Please try again later.')
      }

      const row = await deps.repository.insert({
        id: newId(),
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        locale: input.locale,
        readAt: null,
        createdAt: now().toISOString(),
      })

      if (deps.notifyEmail) {
        try {
          await deps.mailer.send({
            to: deps.notifyEmail,
            replyTo: input.email,
            subject: `[Portfolio] ${input.subject}`,
            text: `From: ${input.name} <${input.email}>\nLocale: ${input.locale}\n\n${input.message}`,
          })
        } catch (error) {
          // A mail outage must not lose the stored message.
          console.error('[contact] notification email failed', error)
        }
      }

      return toContactMessageDto(row)
    },

    async list(limit = 50) {
      const rows = await deps.repository.list(limit)
      return rows.map(toContactMessageDto)
    },

    async setRead(id, read) {
      const existing = await deps.repository.findById(id)
      if (!existing) throw notFound('Message')

      const readAt = read ? (existing.readAt ?? now().toISOString()) : null
      const updated = await deps.repository.setReadAt(id, readAt)
      if (!updated) throw notFound('Message')
      return toContactMessageDto(updated)
    },
  }
}

const CONTACT_RATE_LIMIT = 5
const CONTACT_RATE_WINDOW_MS = 10 * 60 * 1000
const contactRateLimiter = createRateLimiter({ limit: CONTACT_RATE_LIMIT, windowMs: CONTACT_RATE_WINDOW_MS })

let defaultService: ContactService | null = null

/** Lazily wired service for Nitro route handlers. */
export function useContactService(): ContactService {
  if (!defaultService) {
    const config = useRuntimeConfig()
    defaultService = createContactService({
      repository: createContactRepository(),
      mailer: useMailer(),
      rateLimiter: contactRateLimiter,
      notifyEmail: (config.adminEmail as string | undefined) || '',
    })
  }
  return defaultService
}
