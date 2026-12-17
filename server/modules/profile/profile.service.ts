import type { ProfileDto } from '../../../shared/types/dto'
import type { ProfileUpdateInput } from '../../../shared/schemas/profile'
import type { SiteProfile } from '../../../shared/types/entities'
import { resolveLocalized, type AppLocale } from '../../../shared/utils/localized'
import { notFound } from '../../core/errors'
import type { SiteProfileRow } from '../../database/schema'
import { createProfileRepository, type ProfileRepository } from './profile.repository'

export function toProfileDto(row: SiteProfileRow, locale: AppLocale): ProfileDto {
  return {
    name: row.name,
    headline: resolveLocalized(row.headline, locale),
    bio: resolveLocalized(row.bio, locale),
    email: row.email,
    githubUrl: row.githubUrl,
    linkedinUrl: row.linkedinUrl,
    avatarUrl: row.avatarUrl,
  }
}

/** Admin shape keeps both translations plus updatedAt. */
export function toProfileEntity(row: SiteProfileRow): SiteProfile {
  return {
    name: row.name,
    headline: row.headline,
    bio: row.bio,
    email: row.email,
    githubUrl: row.githubUrl,
    linkedinUrl: row.linkedinUrl,
    avatarUrl: row.avatarUrl,
    updatedAt: row.updatedAt,
  }
}

export interface ProfileService {
  getPublic(locale: AppLocale): Promise<ProfileDto>
  getAdmin(): Promise<SiteProfile>
  updateAdmin(input: ProfileUpdateInput): Promise<SiteProfile>
}

export function createProfileService(repository: ProfileRepository): ProfileService {
  return {
    async getPublic(locale) {
      const row = await repository.get()
      if (!row) throw notFound('Profile')
      return toProfileDto(row, locale)
    },

    async getAdmin() {
      const row = await repository.get()
      if (!row) throw notFound('Profile')
      return toProfileEntity(row)
    },

    async updateAdmin(input) {
      const row = await repository.upsert({ ...input, updatedAt: new Date().toISOString() })
      return toProfileEntity(row)
    },
  }
}

let defaultService: ProfileService | null = null

export function useProfileService(): ProfileService {
  if (!defaultService) {
    defaultService = createProfileService(createProfileRepository())
  }
  return defaultService
}
