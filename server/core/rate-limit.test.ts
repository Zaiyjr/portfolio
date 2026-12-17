import { describe, expect, it } from 'vitest'
import { createRateLimiter } from './rate-limit'

describe('createRateLimiter', () => {
  it('allows requests up to the limit inside a window, then blocks', () => {
    let time = 1_000
    const limiter = createRateLimiter({ limit: 2, windowMs: 10_000, now: () => time })

    expect(limiter.check('1.1.1.1')).toEqual({ allowed: true, remaining: 1, retryAfterSeconds: 0 })
    time += 2_000
    expect(limiter.check('1.1.1.1')).toEqual({ allowed: true, remaining: 0, retryAfterSeconds: 0 })
    time += 2_000
    expect(limiter.check('1.1.1.1')).toEqual({ allowed: false, remaining: 0, retryAfterSeconds: 6 })
  })

  it('tracks keys independently and resets after the window', () => {
    let time = 0
    const limiter = createRateLimiter({ limit: 1, windowMs: 5_000, now: () => time })

    expect(limiter.check('a').allowed).toBe(true)
    expect(limiter.check('a').allowed).toBe(false)
    expect(limiter.check('b').allowed).toBe(true)

    time = 5_000
    expect(limiter.check('a').allowed).toBe(true)

    limiter.reset()
    expect(limiter.check('a').allowed).toBe(true)
  })
})
