import { describe, expect, it } from 'vitest'
import { createRateLimiter } from '../../core/rate-limit'
import type { Mailer, OutgoingMail } from '../../core/mailer'
import { createContactService } from './contact.service'

const input = {
  name: 'Somchai',
  email: 'somchai@example.com',
  subject: 'Hello',
  message: 'I would like to work with you on a project.',
  locale: 'en' as const,
  website: '',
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
  const mailer = createFakeMailer()
  const rateLimiter = createRateLimiter({ limit: 2, windowMs: 60_000 })
  const service = createContactService({
    mailer,
    rateLimiter,
    notifyEmail: 'owner@example.com',
    ...overrides,
  })
  return { service, mailer, rateLimiter }
}

describe('contact service', () => {
  it('sends a notification email on submit', async () => {
    const { service, mailer } = makeService()
    const result = await service.submit(input, { ip: '1.1.1.1' })

    expect(result).toEqual({ ok: true })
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
    const { service, mailer } = makeService()
    await service.submit(input, { ip: '1.1.1.1' })
    await service.submit(input, { ip: '1.1.1.1' })

    await expect(service.submit(input, { ip: '1.1.1.1' })).rejects.toMatchObject({
      statusCode: 429,
      code: 'RATE_LIMITED',
    })
    expect(mailer.sent).toHaveLength(2)

    // Another IP is unaffected.
    await expect(service.submit(input, { ip: '2.2.2.2' })).resolves.toEqual({ ok: true })
  })
})
