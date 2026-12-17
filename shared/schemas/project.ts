import { z } from 'zod'
import {
  imageRefSchema,
  isImageRef,
  localeSchema,
  localizedShortTextSchema,
  localizedSummarySchema,
  localizedTextSchema,
  optionalHttpUrl,
  optionalYearSchema,
  slugSchema,
} from './common'

export const projectStatusSchema = z.enum(['draft', 'published'])

const galleryImageSchema = z
  .string()
  .trim()
  .max(500)
  .refine(isImageRef, 'Use a /path or an http(s) URL')
const gallerySchema = z.array(galleryImageSchema).max(12)
const techSchema = z.array(z.string().trim().min(1, 'Required').max(40)).max(20)
const sortOrderSchema = z.number().int().min(0).max(9999)

export const projectInputSchema = z
  .object({
    slug: slugSchema,
    title: localizedShortTextSchema,
    category: localizedShortTextSchema,
    summary: localizedSummarySchema,
    description: localizedTextSchema,
    coverImage: imageRefSchema.default(null),
    gallery: gallerySchema.default([]),
    tech: techSchema.default([]),
    demoUrl: optionalHttpUrl.default(null),
    repoUrl: optionalHttpUrl.default(null),
    year: optionalYearSchema.default(null),
    featured: z.boolean().default(false),
    status: projectStatusSchema.default('draft'),
    sortOrder: sortOrderSchema.default(0),
  })
  .strict()

export const projectUpdateSchema = z
  .object({
    slug: slugSchema.optional(),
    title: localizedShortTextSchema.optional(),
    category: localizedShortTextSchema.optional(),
    summary: localizedSummarySchema.optional(),
    description: localizedTextSchema.optional(),
    coverImage: imageRefSchema.optional(),
    gallery: gallerySchema.optional(),
    tech: techSchema.optional(),
    demoUrl: optionalHttpUrl.optional(),
    repoUrl: optionalHttpUrl.optional(),
    year: optionalYearSchema.optional(),
    featured: z.boolean().optional(),
    status: projectStatusSchema.optional(),
    sortOrder: sortOrderSchema.optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, 'At least one field is required')

export type ProjectInput = z.infer<typeof projectInputSchema>
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>

export const projectListQuerySchema = z.object({
  locale: localeSchema.default('lo'),
  featured: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
  limit: z.coerce.number().int().min(1).max(50).default(50),
})

export const projectSlugParamSchema = z.object({
  slug: slugSchema,
})
