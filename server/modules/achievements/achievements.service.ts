import type { AchievementDto } from '../../../shared/types/dto'
import type { AppLocale } from '../../../shared/utils/localized'
import { resolveLocalized } from '../../../shared/utils/localized'
import type { AchievementRow } from '../../database/schema'
import { createAchievementsRepository, type AchievementsRepository } from './achievements.repository'

export function toAchievementDto(row: AchievementRow, locale: AppLocale): AchievementDto {
  return {
    id: row.id,
    title: resolveLocalized(row.title, locale),
    role: resolveLocalized(row.role, locale),
    achievement: resolveLocalized(row.achievement, locale),
    year: row.year,
    sortOrder: row.sortOrder,
  }
}

export interface AchievementsService {
  listPublic(locale: AppLocale): Promise<AchievementDto[]>
}

export function createAchievementsService(repository: AchievementsRepository): AchievementsService {
  return {
    async listPublic(locale) {
      const rows = await repository.list()
      return rows.map((row) => toAchievementDto(row, locale))
    },
  }
}

let defaultService: AchievementsService | null = null

export function useAchievementsService(): AchievementsService {
  if (!defaultService) {
    defaultService = createAchievementsService(createAchievementsRepository())
  }
  return defaultService
}
