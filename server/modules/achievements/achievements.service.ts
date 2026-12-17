import { randomUUID } from 'node:crypto'
import type { AchievementDto } from '../../../shared/types/dto'
import type { Achievement } from '../../../shared/types/entities'
import type { AchievementInput, AchievementUpdateInput } from '../../../shared/schemas/achievement'
import { resolveLocalized, type AppLocale } from '../../../shared/utils/localized'
import { notFound } from '../../core/errors'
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

/** Admin shape keeps both translations. */
export function toAchievementEntity(row: AchievementRow): Achievement {
  return { ...row }
}

export interface AchievementsService {
  listPublic(locale: AppLocale): Promise<AchievementDto[]>
  listAll(): Promise<Achievement[]>
  getById(id: string): Promise<Achievement>
  create(input: AchievementInput): Promise<Achievement>
  update(id: string, input: AchievementUpdateInput): Promise<Achievement>
  remove(id: string): Promise<void>
}

export function createAchievementsService(repository: AchievementsRepository): AchievementsService {
  return {
    async listPublic(locale) {
      const rows = await repository.list()
      return rows.map((row) => toAchievementDto(row, locale))
    },

    async listAll() {
      const rows = await repository.list(200)
      return rows.map(toAchievementEntity)
    },

    async getById(id) {
      const row = await repository.findById(id)
      if (!row) throw notFound('Achievement')
      return toAchievementEntity(row)
    },

    async create(input) {
      const now = new Date().toISOString()
      const row = await repository.create({ id: randomUUID(), ...input, createdAt: now, updatedAt: now })
      return toAchievementEntity(row)
    },

    async update(id, input) {
      const existing = await repository.findById(id)
      if (!existing) throw notFound('Achievement')
      const updated = await repository.update(id, { ...input, updatedAt: new Date().toISOString() })
      if (!updated) throw notFound('Achievement')
      return toAchievementEntity(updated)
    },

    async remove(id) {
      if (!(await repository.findById(id))) throw notFound('Achievement')
      if (!(await repository.remove(id))) throw notFound('Achievement')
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
