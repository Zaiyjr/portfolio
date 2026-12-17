import { asc, desc } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { achievements, type AchievementRow } from '../../database/schema'

export function createAchievementsRepository(db: Database = useDatabase()) {
  return {
    async list(): Promise<AchievementRow[]> {
      return db
        .select()
        .from(achievements)
        .orderBy(asc(achievements.sortOrder), desc(achievements.year))
        .limit(50)
    },
  }
}

export type AchievementsRepository = ReturnType<typeof createAchievementsRepository>
