import { z } from 'zod'
import { imageRefSchema, localizedShortTextSchema, localizedTextSchema, optionalHttpUrl } from './common'

export const profileUpdateSchema = z
  .object({
    name: z.string().trim().min(1, 'Required').max(120),
    headline: localizedShortTextSchema,
    bio: localizedTextSchema,
    email: z.email().max(200),
    githubUrl: optionalHttpUrl.default(null),
    linkedinUrl: optionalHttpUrl.default(null),
    avatarUrl: imageRefSchema.default(null),
  })
  .strict()

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>
