import { z } from 'zod'
import { localizedShortTextSchema, optionalYearSchema } from './common'

export const achievementInputSchema = z
  .object({
    title: localizedShortTextSchema,
    role: localizedShortTextSchema,
    achievement: localizedShortTextSchema,
    year: optionalYearSchema.default(null),
    sortOrder: z.number().int().min(0).max(9999).default(0),
  })
  .strict()

export type AchievementInput = z.infer<typeof achievementInputSchema>

export const achievementUpdateSchema = z
  .object({
    title: localizedShortTextSchema.optional(),
    role: localizedShortTextSchema.optional(),
    achievement: localizedShortTextSchema.optional(),
    year: optionalYearSchema.optional(),
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, 'At least one field is required')

export type AchievementUpdateInput = z.infer<typeof achievementUpdateSchema>
