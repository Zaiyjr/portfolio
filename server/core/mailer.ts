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
 */
export function createLogMailer(logger: MailerLogger = console): Mailer {
  return {
    async send(mail) {
      logger.info(`[mailer] to=${mail.to} replyTo=${mail.replyTo ?? '-'} subject=${JSON.stringify(mail.subject)}`)
    },
  }
}

export interface ResendMailerOptions {
  apiKey: string
  from: string
  fetchImpl?: typeof fetch
}

/**
 * Production mailer adapter using Resend's HTTP API (Cloudflare Workers compatible).
 */
export function createResendMailer(options: ResendMailerOptions): Mailer {
  const fetchFn = options.fetchImpl ?? fetch

  return {
    async send(mail) {
      const response = await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${options.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: options.from,
          to: [mail.to],
          reply_to: mail.replyTo,
          subject: mail.subject,
          text: mail.text,
        }),
      })

      if (!response.ok) {
        const detail = await response.text().catch(() => '')
        throw new Error(`Resend API error (${response.status}): ${detail}`)
      }
    },
  }
}

let defaultMailer: Mailer | null = null

export function useMailer(): Mailer {
  if (defaultMailer) return defaultMailer

  const config = typeof useRuntimeConfig === 'function' ? useRuntimeConfig() : null
  const apiKey = (config?.resendApiKey as string | undefined)?.trim() || process.env.NUXT_RESEND_API_KEY?.trim()
  const from = (config?.mailFrom as string | undefined)?.trim() || process.env.NUXT_MAIL_FROM?.trim() || 'Portfolio <noreply@portfolio.zict-tech.site>'

  defaultMailer = apiKey ? createResendMailer({ apiKey, from }) : createLogMailer()
  return defaultMailer
}
