export interface OutgoingMail {
  to: string
  replyTo?: string
  subject: string
  text: string
}

export interface Mailer {
  send(mail: OutgoingMail): Promise<void>
}

export interface MailerLogger {
  info: (message: string) => void
}

/**
 * Development mailer adapter: logs the envelope and subject, never the body.
 * A real provider can replace this behind the same Mailer interface later.
 */
export function createLogMailer(logger: MailerLogger = console): Mailer {
  return {
    async send(mail) {
      logger.info(`[mailer] to=${mail.to} replyTo=${mail.replyTo ?? '-'} subject=${JSON.stringify(mail.subject)}`)
    },
  }
}

let defaultMailer: Mailer | null = null

export function useMailer(): Mailer {
  if (!defaultMailer) defaultMailer = createLogMailer()
  return defaultMailer
}
