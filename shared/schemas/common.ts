import { z } from 'zod'
import { SUPPORTED_LOCALES } from '../utils/localized'

export const localeSchema = z.enum(SUPPORTED_LOCALES)

export const localeQuerySchema = z.object({
  locale: localeSchema.default('lo'),
})

export const idParamSchema = z.object({
  id: z.string().trim().min(1).max(64),
})

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens')

export const localizedTextSchema = z.object({
  lo: z.string().trim().min(1, 'Required').max(5000),
  en: z.string().trim().min(1, 'Required').max(5000),
})

export const localizedShortTextSchema = z.object({
  lo: z.string().trim().min(1, 'Required').max(160),
  en: z.string().trim().min(1, 'Required').max(160),
})

export const localizedSummarySchema = z.object({
  lo: z.string().trim().min(1, 'Required').max(400),
  en: z.string().trim().min(1, 'Required').max(400),
})

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function isImageRef(value: string): boolean {
  return value.startsWith('/') || isHttpUrl(value)
}

const blankToNull = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? null : value

/** Optional http(s) URL: blank or null becomes null. */
export const optionalHttpUrl = z.preprocess(
  blankToNull,
  z.union([
    z.null(),
    z
      .string()
      .trim()
      .max(500)
      .refine(isHttpUrl, 'Enter a valid http(s) URL'),
  ]),
)

/** Optional image reference: site-relative path or http(s) URL; blank or null becomes null. */
export const imageRefSchema = z.preprocess(
  blankToNull,
  z.union([
    z.null(),
    z
      .string()
      .trim()
      .max(500)
      .refine(isImageRef, 'Use a /path or an http(s) URL'),
  ]),
)

/** Optional year: blank or null becomes null, otherwise an integer between 1990 and 2100. */
export const optionalYearSchema = z.preprocess(
  blankToNull,
  z.union([z.null(), z.coerce.number().int().min(1990).max(2100)]),
)
