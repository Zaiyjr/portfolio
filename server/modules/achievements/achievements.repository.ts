import { asc, desc, eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { achievements, type AchievementRow, type NewAchievementRow } from '../../database/schema'

export type AchievementChanges = Partial<Omit<NewAchievementRow, 'id' | 'createdAt'>>

export function createAchievementsRepository(db: Database = useDatabase()) {
  return {
    async list(limit = 100): Promise<AchievementRow[]> {
      return db
        .select()
        .from(achievements)
        .orderBy(asc(achievements.sortOrder), desc(achievements.year))
        .limit(limit)
    },

    async findById(id: string): Promise<AchievementRow | undefined> {
      const rows = await db.select().from(achievements).where(eq(achievements.id, id)).limit(1)
      return rows[0]
    },

    async create(values: NewAchievementRow): Promise<AchievementRow> {
      const [row] = await db.insert(achievements).values(values).returning()
      return row!
    },

    async update(id: string, values: AchievementChanges): Promise<AchievementRow | undefined> {
      const [row] = await db.update(achievements).set(values).where(eq(achievements.id, id)).returning()
      return row
    },

    async remove(id: string): Promise<boolean> {
      const rows = await db.delete(achievements).where(eq(achievements.id, id)).returning({ id: achievements.id })
      return rows.length > 0
    },
  }
}

export type AchievementsRepository = ReturnType<typeof createAchievementsRepository>
