import { describe, expect, it } from 'vitest'
import type { SiteProfileRow } from '../../database/schema'
import { createProfileService, toProfileDto, toProfileEntity } from './profile.service'
import type { ProfileRepository } from './profile.repository'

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

function repository(initial: SiteProfileRow | undefined): ProfileRepository {
  let current = initial
  return {
    async get() {
      return current
    },
    async upsert(values) {
      current = {
        id: 1,
        name: values.name,
        headline: values.headline,
        bio: values.bio,
        email: values.email,
        githubUrl: values.githubUrl ?? null,
        linkedinUrl: values.linkedinUrl ?? null,
        avatarUrl: values.avatarUrl ?? null,
        updatedAt: values.updatedAt ?? new Date().toISOString(),
      }
      return current
    },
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
    expect(toProfileEntity(row())).not.toHaveProperty('id')
  })

  it('returns the public profile', async () => {
    const service = createProfileService(repository(row()))
    await expect(service.getPublic('lo')).resolves.toMatchObject({ headline: 'ນັກພັດທະນາ', bio: 'ສະບາຍດີ' })
  })

  it('fails with NOT_FOUND when profile is missing', async () => {
    const service = createProfileService(repository(undefined))
    await expect(service.getPublic('en')).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' })
    await expect(service.getAdmin()).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })

  it('updates the profile singleton with both translations and a timestamp', async () => {
    const service = createProfileService(repository(row()))
    const updated = await service.updateAdmin({
      name: 'Somchai New',
      headline: { lo: 'ນັກອອກແບບ', en: 'Designer' },
      bio: { lo: 'ໃໝ່', en: 'New bio' },
      email: 'new@example.com',
      githubUrl: null,
      linkedinUrl: 'https://linkedin.com/in/example',
      avatarUrl: '/images/avatar.webp',
    })

    expect(updated).toMatchObject({
      name: 'Somchai New',
      headline: { lo: 'ນັກອອກແບບ', en: 'Designer' },
      githubUrl: null,
      linkedinUrl: 'https://linkedin.com/in/example',
      avatarUrl: '/images/avatar.webp',
    })
    await expect(service.getAdmin()).resolves.toMatchObject({ name: 'Somchai New' })
  })
})
