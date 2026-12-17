import type { H3Event } from 'h3'
import type { z } from 'zod'
import { AppError } from '../core/errors'
import { parseInput, ValidationError } from '../core/validation'

/** Convert domain/validation errors into HTTP errors that Nuxt can serialize. */
export function toH3Error(error: unknown): unknown {
  if (error instanceof AppError) {
    return createError({
      statusCode: error.statusCode,
      statusMessage: error.code,
      message: error.message,
      data: { code: error.code },
    })
  }
  if (error instanceof ValidationError) {
    return createError({
      statusCode: error.statusCode,
      statusMessage: error.code,
      message: 'Validation failed',
      data: { code: error.code, issues: error.issues },
    })
  }
  return error
}

/** Run a handler body and translate domain errors. Keeps route files thin. */
export async function handle<T>(fn: () => Promise<T> | T): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    throw toH3Error(error)
  }
}

export function parseQuery<S extends z.ZodType>(event: H3Event, schema: S): z.output<S> {
  return parseInput(schema, getQuery(event))
}

export async function parseBody<S extends z.ZodType>(event: H3Event, schema: S): Promise<z.output<S>> {
  return parseInput(schema, await readBody(event))
}

export function parseRouteParams<S extends z.ZodType>(event: H3Event, schema: S): z.output<S> {
  return parseInput(schema, event.context.params ?? {})
}
