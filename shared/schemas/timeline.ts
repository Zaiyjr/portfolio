import { z } from 'zod'

const localizedField = (max = 200) =>
  z.object({
    lo: z.string().trim().min(1).max(max),
    en: z.string().trim().min(1).max(max),
  })

const optionalLocalizedField = (max = 2000) =>
  z.object({
    lo: z.string().trim().max(max),
    en: z.string().trim().max(max),
  })

const SAFE_IMAGE_SRC_RE = /^(?:https?:\/\/|\/|data:image\/(?:jpeg|jpg|png|webp|gif);base64,)/i

export const timelineCreateSchema = z.object({
  period: localizedField(80),
  tag: localizedField(80),
  title: localizedField(200),
  description: optionalLocalizedField(2000).default({ lo: '', en: '' }),
  images: z
    .array(
      z
        .string()
        .trim()
        .min(1)
        .max(2_000_000)
        .refine((val) => SAFE_IMAGE_SRC_RE.test(val), 'Invalid image URL or data URI'),
    )
    .max(6)
    .default([]),
  sortOrder: z.number().int().min(0).max(9999).default(0),
})

export const timelineUpdateSchema = timelineCreateSchema.partial()

export type TimelineCreateInput = z.infer<typeof timelineCreateSchema>
export type TimelineUpdateInput = z.infer<typeof timelineUpdateSchema>
