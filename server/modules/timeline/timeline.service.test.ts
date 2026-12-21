import { describe, expect, it } from 'vitest'
import { timelineCreateSchema } from '../../../shared/schemas/timeline'
import type { NewTimelineEntryRow, TimelineEntryRow } from '../../database/schema'
import { createTimelineService, type TimelineRepositoryPort } from './timeline.service'

function createMemoryRepo(initial: TimelineEntryRow[] = []): TimelineRepositoryPort {
  const rows = [...initial]
  return {
    async list() {
      return [...rows].sort((a, b) => a.sortOrder - b.sortOrder)
    },
    async findById(id) {
      return rows.find((r) => r.id === id)
    },
    async insert(values: NewTimelineEntryRow) {
      const row: TimelineEntryRow = {
        id: values.id,
        period: values.period,
        tag: values.tag,
        title: values.title,
        description: values.description ?? { lo: '', en: '' },
        images: values.images ?? [],
        sortOrder: values.sortOrder ?? 0,
        createdAt: values.createdAt ?? '',
        updatedAt: values.updatedAt ?? '',
      }
      rows.push(row)
      return row
    },
    async update(id, values) {
      const idx = rows.findIndex((r) => r.id === id)
      if (idx === -1) return undefined
      const current = rows[idx]!
      const updated: TimelineEntryRow = {
        ...current,
        ...values,
        id: current.id,
      }
      rows[idx] = updated
      return updated
    },
    async remove(id) {
      const idx = rows.findIndex((r) => r.id === id)
      if (idx === -1) return false
      rows.splice(idx, 1)
      return true
    },
  }
}

describe('timelineCreateSchema', () => {
  it('accepts safe image URLs and data URIs', () => {
    const parsed = timelineCreateSchema.safeParse({
      period: { lo: '2026', en: '2026' },
      tag: { lo: 'ຝຶກງານ', en: 'Internship' },
      title: { lo: 'ຫົວຂໍ້', en: 'Title' },
      images: [
        'https://example.com/a.jpg',
        '/images/local.png',
        'data:image/jpeg;base64,/9j/4AAQ',
      ],
    })
    expect(parsed.success).toBe(true)
  })

  it('rejects unsafe image schemes like javascript:', () => {
    const parsed = timelineCreateSchema.safeParse({
      period: { lo: '2026', en: '2026' },
      tag: { lo: 'ຝຶກງານ', en: 'Internship' },
      title: { lo: 'ຫົວຂໍ້', en: 'Title' },
      images: ['javascript:alert(1)'],
    })
    expect(parsed.success).toBe(false)
  })
})

describe('createTimelineService', () => {
  it('creates, lists, updates, and removes entries', async () => {
    const service = createTimelineService({
      repository: createMemoryRepo(),
      newId: () => 'tl-1',
      now: () => new Date('2026-12-21T00:00:00.000Z'),
    })

    const created = await service.create({
      period: { lo: '2026', en: '2026' },
      tag: { lo: 'ຝຶກງານ', en: 'Internship' },
      title: { lo: 'AIF', en: 'AIF Internship' },
      description: { lo: 'ລາຍລະອຽດ', en: 'Details' },
      images: ['https://example.com/a.jpg'],
      sortOrder: 1,
    })
    expect(created.id).toBe('tl-1')

    const pubEn = await service.listPublic('en')
    expect(pubEn).toHaveLength(1)
    expect(pubEn[0]?.title).toBe('AIF Internship')

    const updated = await service.update('tl-1', { title: { lo: 'AIF 2', en: 'AIF 2' } })
    expect(updated.title.en).toBe('AIF 2')

    await service.remove('tl-1')
    const afterDelete = await service.listAdmin()
    expect(afterDelete).toHaveLength(0)
  })

  it('throws 404 error when updating or removing a missing entry', async () => {
    const service = createTimelineService({ repository: createMemoryRepo() })
    await expect(service.update('missing', { sortOrder: 2 })).rejects.toThrow(/not found/i)
    await expect(service.remove('missing')).rejects.toThrow(/not found/i)
  })
})
