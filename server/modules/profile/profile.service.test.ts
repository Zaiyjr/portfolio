import { describe, expect, it } from 'vitest'
import type { SiteProfileRow } from '../../database/schema'
import { createProfileService, toProfileDto } from './profile.service'

function row(overrides: Partial<SiteProfileRow> = {}): SiteProfileRow {
  return {
    id: 1,
    name: 'Somchai',
    headline: { lo: 'ນັກພັດທະນາ', en: 'Developer' },
    bio: { lo: 'ສະບາຍດີ', en: 'Hello' },
    email: 'hello@example.com',
    githubUrl: 'https://github.com/example',
    linkedinUrl: null,
    avatarUrl: null,
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('profile service', () => {
  it('maps localized fields for the requested locale', () => {
    expect(toProfileDto(row(), 'en')).toEqual({
      name: 'Somchai',
      headline: 'Developer',
      bio: 'Hello',
      email: 'hello@example.com',
      githubUrl: 'https://github.com/example',
      linkedinUrl: null,
      avatarUrl: null,
    })
  })

  it('returns the public profile', async () => {
    const service = createProfileService({ get: async () => row() })
    await expect(service.getPublic('lo')).resolves.toMatchObject({ headline: 'ນັກພັດທະນາ', bio: 'ສະບາຍດີ' })
  })

  it('fails with NOT_FOUND when profile is missing', async () => {
    const service = createProfileService({ get: async () => undefined })
    await expect(service.getPublic('en')).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' })
  })
})
