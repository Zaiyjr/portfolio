export const SUPPORTED_LOCALES = ['lo', 'en'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]
export type LocalizedText = Record<AppLocale, string>

/**
 * Pick the text for `locale`, falling back to the default locale, then to any non-empty value.
 */
export function resolveLocalized(
  value: LocalizedText,
  locale: string,
  fallback: AppLocale = 'lo',
): string {
  const exact = value[locale as AppLocale]
  if (exact && exact.trim()) return exact

  const fallbackValue = value[fallback]
  if (fallbackValue && fallbackValue.trim()) return fallbackValue

  return SUPPORTED_LOCALES.map((l) => value[l]).find((v) => v && v.trim()) ?? ''
}
