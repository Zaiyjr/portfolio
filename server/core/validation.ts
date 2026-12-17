import type { z } from 'zod'

export interface ValidationIssue {
  path: string
  message: string
}

export class ValidationError extends Error {
  readonly code = 'VALIDATION'
  readonly statusCode = 422

  constructor(readonly issues: ValidationIssue[]) {
    super('Validation failed')
    this.name = 'ValidationError'
  }
}

function toIssues(error: z.ZodError): ValidationIssue[] {
  return error.issues.map((issue) => ({
    path: issue.path.map(String).join('.'),
    message: issue.message,
  }))
}

/** Parse untrusted input with a zod schema, throwing a ValidationError with flat issues. */
export function parseInput<S extends z.ZodType>(schema: S, input: unknown): z.output<S> {
  const result = schema.safeParse(input)
  if (!result.success) throw new ValidationError(toIssues(result.error))
  return result.data
}
