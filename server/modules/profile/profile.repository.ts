import { eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { siteProfile, type SiteProfileRow } from '../../database/schema'

export const PROFILE_ID = 1

export function createProfileRepository(db: Database = useDatabase()) {
  return {
    async get(): Promise<SiteProfileRow | undefined> {
      const rows = await db.select().from(siteProfile).where(eq(siteProfile.id, PROFILE_ID)).limit(1)
      return rows[0]
    },
  }
}

export type ProfileRepository = ReturnType<typeof createProfileRepository>
