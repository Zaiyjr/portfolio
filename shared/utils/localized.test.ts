import { describe, expect, it } from 'vitest'
import { resolveLocalized } from './localized'

describe('resolveLocalized', () => {
  const text = { lo: 'ສະບາຍດີ', en: 'Hello' }

  it('returns the exact locale', () => {
    expect(resolveLocalized(text, 'en')).toBe('Hello')
    expect(resolveLocalized(text, 'lo')).toBe('ສະບາຍດີ')
  })

  it('falls back to the default locale for an unknown locale', () => {
    expect(resolveLocalized(text, 'fr')).toBe('ສະບາຍດີ')
  })

  it('falls back when the requested locale is blank', () => {
    expect(resolveLocalized({ lo: '   ', en: 'Hello' }, 'lo')).toBe('Hello')
  })

  it('returns an empty string when nothing is set', () => {
    expect(resolveLocalized({ lo: '', en: '' }, 'en')).toBe('')
  })
})
