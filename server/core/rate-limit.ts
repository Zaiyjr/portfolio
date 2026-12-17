export interface RateLimiterOptions {
  limit: number
  windowMs: number
  now?: () => number
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export interface RateLimiter {
  check(key: string): RateLimitResult
  reset(): void
}

/** In-memory fixed-window rate limiter. Good enough for a single-instance portfolio. */
export function createRateLimiter({ limit, windowMs, now = Date.now }: RateLimiterOptions): RateLimiter {
  const hits = new Map<string, { count: number; resetAt: number }>()

  function prune(current: number) {
    if (hits.size < 500) return
    for (const [key, window] of hits) {
      if (window.resetAt <= current) hits.delete(key)
    }
  }

  return {
    check(key) {
      const current = now()
      const existing = hits.get(key)

      if (!existing || existing.resetAt <= current) {
        prune(current)
        hits.set(key, { count: 1, resetAt: current + windowMs })
        return { allowed: true, remaining: Math.max(0, limit - 1), retryAfterSeconds: 0 }
      }

      if (existing.count >= limit) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - current) / 1000)),
        }
      }

      existing.count += 1
      return { allowed: true, remaining: Math.max(0, limit - existing.count), retryAfterSeconds: 0 }
    },

    reset() {
      hits.clear()
    },
  }
}
