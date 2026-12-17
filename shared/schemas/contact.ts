import { z } from 'zod'
import { localeSchema } from './common'

export const contactInputSchema = z
  .object({
    name: z.string().trim().min(2, 'Required').max(80),
    email: z.email().max(200),
    subject: z.string().trim().min(2, 'Required').max(120),
    message: z.string().trim().min(10, 'Tell me a bit more').max(2000),
    locale: localeSchema.default('lo'),
    /** Honeypot: must stay empty. Bots that fill it are rejected. */
    website: z.string().max(0, 'Spam detected').optional().default(''),
  })
  .strict()

export type ContactInput = z.infer<typeof contactInputSchema>

export const messageIdParamSchema = z.object({
  id: z.string().trim().min(1).max(64),
})

export const contactMessageUpdateSchema = z
  .object({
    read: z.boolean(),
  })
  .strict()

export const contactListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
})
