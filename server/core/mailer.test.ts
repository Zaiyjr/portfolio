import { describe, expect, it } from 'vitest'
import { createLogMailer } from './mailer'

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
