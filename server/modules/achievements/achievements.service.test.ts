import { describe, expect, it } from 'vitest'
import type { AchievementRow } from '../../database/schema'
import { createAchievementsService, toAchievementDto } from './achievements.service'
import type { AchievementsRepository } from './achievements.repository'

const text = (lo: string, en: string) => ({ lo, en })

const row: AchievementRow = {
  id: 'a1',
  title: text('ແຂ່ງຂັນ Hackathon', 'Hackathon'),
  role: text('ນັກພັດທະນາ', 'Developer'),
  achievement: text('ອັນດັບ 1', '1st place'),
  year: 2025,
  sortOrder: 0,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

describe('achievements service', () => {
  it('maps localized fields', () => {
    expect(toAchievementDto(row, 'en')).toEqual({
      id: 'a1',
      title: 'Hackathon',
      role: 'Developer',
      achievement: '1st place',
      year: 2025,
      sortOrder: 0,
    })
  })

  it('lists achievements for the requested locale', async () => {
    const service = createAchievementsService({ list: async () => [row] } as AchievementsRepository)
    await expect(service.listPublic('lo')).resolves.toEqual([
      { id: 'a1', title: 'ແຂ່ງຂັນ Hackathon', role: 'ນັກພັດທະນາ', achievement: 'ອັນດັບ 1', year: 2025, sortOrder: 0 },
    ])
  })
})
