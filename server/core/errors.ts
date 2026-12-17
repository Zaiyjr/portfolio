export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export const notFound = (what = 'Resource') => new AppError(404, 'NOT_FOUND', `${what} not found`)
export const unauthorized = (message = 'Authentication required') => new AppError(401, 'UNAUTHORIZED', message)
export const forbidden = (message = 'Not allowed') => new AppError(403, 'FORBIDDEN', message)
export const conflict = (message: string) => new AppError(409, 'CONFLICT', message)
export const tooManyRequests = (message = 'Too many requests') => new AppError(429, 'RATE_LIMITED', message)

/** Detect SQLite/libSQL unique-constraint errors, including wrapped causes. */
export function isUniqueConstraintError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  const candidate = error as { code?: string; message?: string; cause?: unknown }
  const code = candidate.code ?? ''
  const message = candidate.message ?? ''
  if (code.startsWith('SQLITE_CONSTRAINT') && (code.includes('UNIQUE') || code.includes('PRIMARYKEY'))) return true
  if (message.includes('UNIQUE constraint failed')) return true
  return candidate.cause ? isUniqueConstraintError(candidate.cause) : false
}
