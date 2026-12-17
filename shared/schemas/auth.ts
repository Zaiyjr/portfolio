import { z } from 'zod'

export const loginSchema = z
  .object({
    email: z.email().max(200),
    password: z.string().min(8, 'At least 8 characters').max(200),
  })
  .strict()
