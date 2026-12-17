import { and, asc, desc, eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { projects, type NewProjectRow, type ProjectRow } from '../../database/schema'
import type { ProjectStatus } from '../../../shared/types/entities'

export interface ProjectFilters {
  status?: ProjectStatus
  featured?: boolean
  limit?: number
}

export function createProjectsRepository(db: Database = useDatabase()) {
  return {
    async list(filters: ProjectFilters = {}): Promise<ProjectRow[]> {
      const conditions = []
      if (filters.status) conditions.push(eq(projects.status, filters.status))
      if (typeof filters.featured === 'boolean') conditions.push(eq(projects.featured, filters.featured))

      return db
        .select()
        .from(projects)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt))
        .limit(filters.limit ?? 50)
    },

    async findBySlug(slug: string): Promise<ProjectRow | undefined> {
      const rows = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1)
      return rows[0]
    },
  }
}

export type ProjectsRepository = ReturnType<typeof createProjectsRepository>
export type { NewProjectRow, ProjectRow }
