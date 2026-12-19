import { describe, expect, it, vi } from 'vitest'
import { createLogMailer, createResendMailer } from './mailer'

describe('createLogMailer', () => {
  it('logs envelope metadata without the message body', async () => {
    const lines: string[] = []
    const mailer = createLogMailer({ info: (line) => lines.push(line) })

    await mailer.send({
      to: 'owner@example.com',
      replyTo: 'visitor@example.com',
      subject: 'Hello there',
      text: 'secret body text',
    })

    expect(lines).toHaveLength(1)
    expect(lines[0]).toContain('to=owner@example.com')
    expect(lines[0]).toContain('replyTo=visitor@example.com')
    expect(lines[0]).toContain('subject="Hello there"')
    expect(lines[0]).not.toContain('secret body text')
  })
})

describe('createResendMailer', () => {
  it('posts email payload to Resend API', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }),
    )
    const mailer = createResendMailer({
      apiKey: 're_test_key',
      from: 'Portfolio <noreply@portfolio.zict-tech.site>',
      fetchImpl: fetchMock,
    })

    await mailer.send({
      to: 'owner@example.com',
      replyTo: 'visitor@example.com',
      subject: 'New inquiry',
      text: 'Hello!',
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]!
    expect(url).toBe('https://api.resend.com/emails')
    expect(init?.method).toBe('POST')
    expect(JSON.parse(String(init?.body))).toEqual({
      from: 'Portfolio <noreply@portfolio.zict-tech.site>',
      to: ['owner@example.com'],
      reply_to: 'visitor@example.com',
      subject: 'New inquiry',
      text: 'Hello!',
    })
  })

  it('throws on non-OK Resend response', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response('Unauthorized', { status: 401 }),
    )
    const mailer = createResendMailer({
      apiKey: 'bad_key',
      from: 'Portfolio <noreply@portfolio.zict-tech.site>',
      fetchImpl: fetchMock,
    })

    await expect(
      mailer.send({
        to: 'owner@example.com',
        subject: 'Hi',
        text: 'Body',
      }),
    ).rejects.toThrow('Resend API error (401): Unauthorized')
  })
})
