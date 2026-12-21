import { randomUUID } from 'node:crypto'
import type { TimelineCreateInput, TimelineUpdateInput } from '../../../shared/schemas/timeline'
import type { TimelineEntryDto } from '../../../shared/types/dto'
import type { TimelineEntry } from '../../../shared/types/entities'
import { resolveLocalized, type AppLocale } from '../../../shared/utils/localized'
import { notFound } from '../../core/errors'
import type { NewTimelineEntryRow, TimelineEntryRow } from '../../database/schema'
import { createTimelineRepository } from './timeline.repository'

export function toTimelineDto(row: TimelineEntryRow, locale: AppLocale): TimelineEntryDto {
  return {
    id: row.id,
    period: resolveLocalized(row.period, locale),
    tag: resolveLocalized(row.tag, locale),
    title: resolveLocalized(row.title, locale),
    description: resolveLocalized(row.description, locale),
    images: row.images,
    sortOrder: row.sortOrder,
  }
}

export function toTimelineAdmin(row: TimelineEntryRow): TimelineEntry {
  return {
    id: row.id,
    period: row.period,
    tag: row.tag,
    title: row.title,
    description: row.description,
    images: row.images,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export interface TimelineRepositoryPort {
  list(): Promise<TimelineEntryRow[]>
  findById(id: string): Promise<TimelineEntryRow | undefined>
  insert(values: NewTimelineEntryRow): Promise<TimelineEntryRow>
  update(id: string, values: Partial<NewTimelineEntryRow>): Promise<TimelineEntryRow | undefined>
  remove(id: string): Promise<boolean>
}

export function createTimelineService(deps: {
  repository: TimelineRepositoryPort
  newId?: () => string
  now?: () => Date
}) {
  const newId = deps.newId ?? randomUUID
  const now = deps.now ?? (() => new Date())

  return {
    async listPublic(locale: AppLocale): Promise<TimelineEntryDto[]> {
      const rows = await deps.repository.list()
      return rows.map((row) => toTimelineDto(row, locale))
    },

    async listAdmin(): Promise<TimelineEntry[]> {
      const rows = await deps.repository.list()
      return rows.map(toTimelineAdmin)
    },

    async create(input: TimelineCreateInput): Promise<TimelineEntry> {
      const timestamp = now().toISOString()
      const row = await deps.repository.insert({
        id: newId(),
        period: input.period,
        tag: input.tag,
        title: input.title,
        description: input.description,
        images: input.images,
        sortOrder: input.sortOrder,
        createdAt: timestamp,
        updatedAt: timestamp,
      })
      return toTimelineAdmin(row)
    },

    async update(id: string, input: TimelineUpdateInput): Promise<TimelineEntry> {
      const existing = await deps.repository.findById(id)
      if (!existing) throw notFound('Timeline entry')

      const updated = await deps.repository.update(id, {
        ...input,
        updatedAt: now().toISOString(),
      })
      if (!updated) throw notFound('Timeline entry')
      return toTimelineAdmin(updated)
    },

    async remove(id: string): Promise<void> {
      const deleted = await deps.repository.remove(id)
      if (!deleted) throw notFound('Timeline entry')
    },
  }
}

let defaultService: ReturnType<typeof createTimelineService> | null = null

export function useTimelineService() {
  if (!defaultService) {
    defaultService = createTimelineService({ repository: createTimelineRepository() })
  }
  return defaultService
}
