import { describe, expect, it } from 'vitest'
import { createRateLimiter } from '../../core/rate-limit'
import type { Mailer, OutgoingMail } from '../../core/mailer'
import type { MessageRow, NewMessageRow } from '../../database/schema'
import { createContactService, toContactMessageDto, type ContactRepositoryPort } from './contact.service'

const input = {
  name: 'Somchai',
  email: 'somchai@example.com',
  subject: 'Hello',
  message: 'I would like to work with you on a project.',
  locale: 'en' as const,
  website: '',
}

function createFakeRepository(rows: MessageRow[] = []) {
  const repo: ContactRepositoryPort & { rows: MessageRow[] } = {
    rows,
    async insert(values: NewMessageRow) {
      const row: MessageRow = {
        ...values,
        locale: values.locale ?? 'lo',
        createdAt: values.createdAt ?? new Date().toISOString(),
        readAt: values.readAt ?? null,
      }
      repo.rows.unshift(row)
      return row
    },
    async list(limit = 50) {
      return repo.rows.slice(0, limit)
    },
    async findById(id) {
      return repo.rows.find((row) => row.id === id)
    },
    async setReadAt(id, readAt) {
      const row = repo.rows.find((item) => item.id === id)
      if (!row) return undefined
      row.readAt = readAt
      return row
    },
  }
  return repo
}

function createFakeMailer() {
  const sent: OutgoingMail[] = []
  const mailer: Mailer & { sent: OutgoingMail[] } = {
    sent,
    async send(mail) {
      sent.push(mail)
    },
  }
  return mailer
}

function makeService(overrides: Partial<Parameters<typeof createContactService>[0]> = {}) {
  const repository = createFakeRepository()
  const mailer = createFakeMailer()
  const rateLimiter = createRateLimiter({ limit: 2, windowMs: 60_000 })
  const service = createContactService({
    repository,
    mailer,
    rateLimiter,
    notifyEmail: 'owner@example.com',
    newId: () => 'msg-1',
    now: () => new Date('2026-01-01T10:00:00.000Z'),
    ...overrides,
  })
  return { service, repository, mailer, rateLimiter }
}

describe('contact service', () => {
  it('stores a message and sends a notification email', async () => {
    const { service, repository, mailer } = makeService()
    const dto = await service.submit(input, { ip: '1.1.1.1' })

    expect(dto).toEqual({
      id: 'msg-1',
      name: 'Somchai',
      email: 'somchai@example.com',
      subject: 'Hello',
      message: input.message,
      locale: 'en',
      createdAt: '2026-01-01T10:00:00.000Z',
      readAt: null,
    })
    expect(repository.rows).toHaveLength(1)
    expect(mailer.sent).toEqual([
      {
        to: 'owner@example.com',
        replyTo: 'somchai@example.com',
        subject: '[Portfolio] Hello',
        text: expect.stringContaining('Somchai <somchai@example.com>'),
      },
    ])
  })

  it('rate limits submissions per IP', async () => {
    const { service, repository } = makeService()
    await service.submit(input, { ip: '1.1.1.1' })
    await service.submit(input, { ip: '1.1.1.1' })

    await expect(service.submit(input, { ip: '1.1.1.1' })).rejects.toMatchObject({
      statusCode: 429,
      code: 'RATE_LIMITED',
    })
    expect(repository.rows).toHaveLength(2)

    // Another IP is unaffected.
    await expect(service.submit(input, { ip: '2.2.2.2' })).resolves.toMatchObject({ id: 'msg-1' })
  })

  it('keeps the message when the mailer fails', async () => {
    const mailer: Mailer = {
      async send() {
        throw new Error('smtp down')
      },
    }
    const { service, repository } = makeService({ mailer })
    await expect(service.submit(input, { ip: '1.1.1.1' })).resolves.toMatchObject({ subject: 'Hello' })
    expect(repository.rows).toHaveLength(1)
  })

  it('lists newest first and toggles read state', async () => {
    const repository = createFakeRepository([
      { id: 'm1', name: 'A', email: 'a@example.com', subject: 'One', message: 'First message here', locale: 'lo', createdAt: '2026-01-02T00:00:00.000Z', readAt: null },
      { id: 'm2', name: 'B', email: 'b@example.com', subject: 'Two', message: 'Second message here', locale: 'en', createdAt: '2026-01-01T00:00:00.000Z', readAt: '2026-01-01T01:00:00.000Z' },
    ])
    const { service } = makeService({ repository, now: () => new Date('2026-01-03T00:00:00.000Z') })

    expect((await service.list()).map((m) => m.id)).toEqual(['m1', 'm2'])
    expect((await service.list(1)).map((m) => m.id)).toEqual(['m1'])

    const read = await service.setRead('m1', true)
    expect(read.readAt).toBe('2026-01-03T00:00:00.000Z')
    // Marking an already-read message again keeps the original timestamp.
    expect((await service.setRead('m1', true)).readAt).toBe('2026-01-03T00:00:00.000Z')

    expect((await service.setRead('m1', false)).readAt).toBeNull()
    await expect(service.setRead('missing', true)).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' })
  })

  it('maps rows to DTOs', () => {
    expect(
      toContactMessageDto({
        id: 'm1', name: 'A', email: 'a@example.com', subject: 'One', message: 'First message here',
        locale: 'lo', createdAt: '2026-01-02T00:00:00.000Z', readAt: null,
      }),
    ).toMatchObject({ id: 'm1', locale: 'lo', readAt: null })
  })
})
