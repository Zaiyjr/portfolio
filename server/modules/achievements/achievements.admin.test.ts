import { describe, expect, it } from 'vitest'
import type { AchievementRow, NewAchievementRow } from '../../database/schema'
import { createAchievementsService } from './achievements.service'
import type { AchievementChanges, AchievementsRepository } from './achievements.repository'

const text = (lo: string, en: string) => ({ lo, en })

function row(overrides: Partial<AchievementRow> = {}): AchievementRow {
  return {
    id: 'a1',
    title: text('ແຂ່ງຂັນ', 'Hackathon'),
    role: text('ນັກພັດທະນາ', 'Developer'),
    achievement: text('ອັນດັບ 1', '1st place'),
    year: 2025,
    sortOrder: 0,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

function fakeRepository(initial: AchievementRow[] = []) {
  const rows = [...initial]
  const repo: AchievementsRepository = {
    async list(limit = 100) {
      return rows.slice(0, limit)
    },
    async findById(id) {
      return rows.find((item) => item.id === id)
    },
    async create(values: NewAchievementRow) {
      const created = { ...values, createdAt: values.createdAt!, updatedAt: values.updatedAt! } as AchievementRow
      rows.push(created)
      return created
    },
    async update(id: string, values: AchievementChanges) {
      const index = rows.findIndex((item) => item.id === id)
      if (index === -1) return undefined
      rows[index] = { ...rows[index]!, ...values } as AchievementRow
      return rows[index]
    },
    async remove(id) {
      const index = rows.findIndex((item) => item.id === id)
      if (index === -1) return false
      rows.splice(index, 1)
      return true
    },
  }
  return { repo, rows }
}

const input = {
  title: text('ລາງວັນໃໝ່', 'New award'),
  role: text('ນັກອອກແບບ', 'Designer'),
  achievement: text('ຊະນະເລີດ', 'Winner'),
  year: 2026,
  sortOrder: 1,
}

describe('achievements admin service', () => {
  it('supports create, read, update and delete', async () => {
    const { repo, rows } = fakeRepository([row()])
    const service = createAchievementsService(repo)

    expect((await service.listAll()).map((item) => item.id)).toEqual(['a1'])
    await expect(service.getById('a1')).resolves.toMatchObject({ year: 2025 })

    const created = await service.create(input)
    expect(created).toMatchObject({ ...input, id: expect.any(String) })
    expect(rows).toHaveLength(2)

    const updated = await service.update(created.id, { year: 2027, title: text('ປີໃໝ່', 'New year') })
    expect(updated).toMatchObject({ year: 2027, title: { en: 'New year' } })

    await service.remove(created.id)
    expect(rows).toHaveLength(1)
    await expect(service.update('missing', { year: 2027 })).rejects.toMatchObject({ code: 'NOT_FOUND' })
    await expect(service.remove('missing')).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})
