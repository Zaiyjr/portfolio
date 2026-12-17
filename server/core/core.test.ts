import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { AppError, conflict, notFound, tooManyRequests, unauthorized } from './errors'
import { parseInput, ValidationError } from './validation'

describe('parseInput', () => {
  const schema = z.object({ name: z.string().trim().min(2), count: z.number().default(1) })

  it('returns parsed output with defaults and trims', () => {
    expect(parseInput(schema, { name: '  ok ' })).toEqual({ name: 'ok', count: 1 })
  })

  it('throws ValidationError with flat issue paths', () => {
    try {
      parseInput(schema, { name: 'x' })
      expect.unreachable()
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError)
      const validation = error as ValidationError
      expect(validation.statusCode).toBe(422)
      expect(validation.issues).toEqual([{ path: 'name', message: 'Too small: expected string to have >=2 characters' }])
    }
  })
})

describe('AppError factories', () => {
  it('carry status codes and codes', () => {
    expect(notFound('Project')).toMatchObject({ statusCode: 404, code: 'NOT_FOUND', message: 'Project not found' })
    expect(unauthorized()).toMatchObject({ statusCode: 401, code: 'UNAUTHORIZED' })
    expect(conflict('Slug taken')).toMatchObject({ statusCode: 409, code: 'CONFLICT' })
    expect(tooManyRequests()).toMatchObject({ statusCode: 429, code: 'RATE_LIMITED' })
    expect(notFound()).toBeInstanceOf(AppError)
  })
})
