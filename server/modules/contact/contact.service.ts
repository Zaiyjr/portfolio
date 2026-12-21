import type { ContactInput } from '../../../shared/schemas/contact'
import { tooManyRequests } from '../../core/errors'
import { useMailer, type Mailer } from '../../core/mailer'
import { createRateLimiter, type RateLimiter } from '../../core/rate-limit'

export interface ContactServiceDeps {
  mailer: Mailer
  rateLimiter: RateLimiter
  notifyEmail: string
}

export interface ContactService {
  submit(input: ContactInput, meta: { ip?: string }): Promise<{ ok: true }>
}

export function createContactService(deps: ContactServiceDeps): ContactService {
  return {
    async submit(input, meta) {
      const limit = deps.rateLimiter.check(meta.ip?.trim() || 'unknown')
      if (!limit.allowed) {
        throw tooManyRequests('Too many messages sent. Please try again later.')
      }

      if (deps.notifyEmail) {
        await deps.mailer.send({
          to: deps.notifyEmail,
          replyTo: input.email,
          subject: `[Portfolio] ${input.subject}`,
          text: `From: ${input.name} <${input.email}>\nLocale: ${input.locale}\n\n${input.message}`,
        })
      }

      return { ok: true }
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
      mailer: useMailer(),
      rateLimiter: contactRateLimiter,
      notifyEmail: (config.adminEmail as string | undefined) || '',
    })
  }
  return defaultService
}
