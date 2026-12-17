import type { H3Event } from 'h3'
import { forbidden, unauthorized } from '../core/errors'
import { verifyAdminPasswordHash } from '../core/password'

export interface AdminUser {
  email: string
  role: 'admin'
}

/** Compare submitted credentials with the admin values from private runtime config. */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const config = useRuntimeConfig()
  const adminEmail = ((config.adminEmail as string | undefined) ?? '').trim().toLowerCase()
  const adminPasswordHash = (config.adminPasswordHash as string | undefined) ?? ''
  if (!adminEmail || !adminPasswordHash) return false

  const emailMatches = email.trim().toLowerCase() === adminEmail
  const passwordMatches = await verifyAdminPasswordHash(password, adminPasswordHash)
  return emailMatches && passwordMatches
}

/** Start an authenticated admin session. The cookie is sealed with NUXT_APP_SECRET. */
export async function startAdminSession(event: H3Event, email: string): Promise<AdminUser> {
  const user: AdminUser = { email: email.trim().toLowerCase(), role: 'admin' }
  await setUserSession(event, { user })
  return user
}

/** Require a valid admin session, throwing a 401/403 HTTP error otherwise. */
export async function requireAdmin(event: H3Event) {
  const session = await requireUserSession(event, { status: 401, message: 'Authentication required' })
  if ((session.user as { role?: string }).role !== 'admin') {
    await clearUserSession(event)
    throw toH3Error(forbidden())
  }
  return session.user as unknown as AdminUser
}

export function invalidCredentialsError() {
  return toH3Error(unauthorized('Invalid email or password'))
}
