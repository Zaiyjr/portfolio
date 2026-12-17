import { eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { siteProfile, type NewSiteProfileRow, type SiteProfileRow } from '../../database/schema'

export const PROFILE_ID = 1

export function createProfileRepository(db: Database = useDatabase()) {
  return {
    async get(): Promise<SiteProfileRow | undefined> {
      const rows = await db.select().from(siteProfile).where(eq(siteProfile.id, PROFILE_ID)).limit(1)
      return rows[0]
    },

    async upsert(values: NewSiteProfileRow): Promise<SiteProfileRow> {
      const now = new Date().toISOString()
      const [row] = await db
        .insert(siteProfile)
        .values({ ...values, id: PROFILE_ID })
        .onConflictDoUpdate({
          target: siteProfile.id,
          set: {
            name: values.name,
            headline: values.headline,
            bio: values.bio,
            email: values.email,
            githubUrl: values.githubUrl ?? null,
            linkedinUrl: values.linkedinUrl ?? null,
            avatarUrl: values.avatarUrl ?? null,
            updatedAt: values.updatedAt ?? now,
          },
        })
        .returning()
      return row!
    },
  }
}

export type ProfileRepository = ReturnType<typeof createProfileRepository>
