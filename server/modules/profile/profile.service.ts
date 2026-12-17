import type { ProfileDto } from '../../../shared/types/dto'
import type { AppLocale } from '../../../shared/utils/localized'
import { resolveLocalized } from '../../../shared/utils/localized'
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

export interface ProfileService {
  getPublic(locale: AppLocale): Promise<ProfileDto>
}

export function createProfileService(repository: ProfileRepository): ProfileService {
  return {
    async getPublic(locale) {
      const row = await repository.get()
      if (!row) throw notFound('Profile')
      return toProfileDto(row, locale)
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
