import { asc, eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { timelineEntries, type NewTimelineEntryRow, type TimelineEntryRow } from '../../database/schema'

export function createTimelineRepository(db: Database = useDatabase()) {
  return {
    list(): Promise<TimelineEntryRow[]> {
      return db.select().from(timelineEntries).orderBy(asc(timelineEntries.sortOrder), asc(timelineEntries.createdAt))
    },

    async findById(id: string): Promise<TimelineEntryRow | undefined> {
      const [row] = await db.select().from(timelineEntries).where(eq(timelineEntries.id, id)).limit(1)
      return row
    },

    async insert(values: NewTimelineEntryRow): Promise<TimelineEntryRow> {
      const [row] = await db.insert(timelineEntries).values(values).returning()
      if (!row) throw new Error('Failed to insert timeline entry')
      return row
    },

    async update(id: string, values: Partial<NewTimelineEntryRow>): Promise<TimelineEntryRow | undefined> {
      const [row] = await db.update(timelineEntries).set(values).where(eq(timelineEntries.id, id)).returning()
      return row
    },

    async remove(id: string): Promise<boolean> {
      const deleted = await db.delete(timelineEntries).where(eq(timelineEntries.id, id)).returning({ id: timelineEntries.id })
      return deleted.length > 0
    },
  }
}
