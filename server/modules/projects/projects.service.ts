import { randomUUID } from 'node:crypto'
import type { ProjectDetailDto, ProjectSummaryDto } from '../../../shared/types/dto'
import type { Project } from '../../../shared/types/entities'
import type { ProjectInput, ProjectUpdateInput } from '../../../shared/schemas/project'
import { resolveLocalized, type AppLocale } from '../../../shared/utils/localized'
import { conflict, isUniqueConstraintError, notFound } from '../../core/errors'
import type { NewProjectRow, ProjectRow } from '../../database/schema'
import { createProjectsRepository, type ProjectsRepository } from './projects.repository'

export function toProjectSummary(row: ProjectRow, locale: AppLocale): ProjectSummaryDto {
  return {
    id: row.id,
    slug: row.slug,
    title: resolveLocalized(row.title, locale),
    category: resolveLocalized(row.category, locale),
    summary: resolveLocalized(row.summary, locale),
    coverImage: row.coverImage,
    tech: row.tech,
    year: row.year,
    featured: row.featured,
    sortOrder: row.sortOrder,
  }
}

export function toProjectDetail(row: ProjectRow, locale: AppLocale): ProjectDetailDto {
  return {
    ...toProjectSummary(row, locale),
    description: resolveLocalized(row.description, locale),
    gallery: row.gallery,
    demoUrl: row.demoUrl,
    repoUrl: row.repoUrl,
  }
}

/** Admin shape keeps both translations. */
export function toProjectEntity(row: ProjectRow): Project {
  return { ...row }
}

export interface ProjectsService {
  listPublished(locale: AppLocale, options?: { featured?: boolean; limit?: number }): Promise<ProjectSummaryDto[]>
  getPublishedBySlug(slug: string, locale: AppLocale): Promise<ProjectDetailDto>
  listAll(): Promise<Project[]>
  getById(id: string): Promise<Project>
  create(input: ProjectInput): Promise<Project>
  update(id: string, input: ProjectUpdateInput): Promise<Project>
  remove(id: string): Promise<void>
}

export function createProjectsService(repository: ProjectsRepository): ProjectsService {
  const slugConflict = () => conflict('Slug is already in use')

  return {
    async listPublished(locale, options = {}) {
      const rows = await repository.list({
        status: 'published',
        featured: options.featured,
        limit: options.limit,
      })
      return rows.map((row) => toProjectSummary(row, locale))
    },

    async getPublishedBySlug(slug, locale) {
      const row = await repository.findBySlug(slug)
      if (!row || row.status !== 'published') throw notFound('Project')
      return toProjectDetail(row, locale)
    },

    async listAll() {
      const rows = await repository.list({ limit: 200 })
      return rows.map(toProjectEntity)
    },

    async getById(id) {
      const row = await repository.findById(id)
      if (!row) throw notFound('Project')
      return toProjectEntity(row)
    },

    async create(input) {
      if (await repository.findBySlug(input.slug)) throw slugConflict()
      const now = new Date().toISOString()
      const values: NewProjectRow = { id: randomUUID(), ...input, createdAt: now, updatedAt: now }
      try {
        return toProjectEntity(await repository.create(values))
      } catch (error) {
        if (isUniqueConstraintError(error)) throw slugConflict()
        throw error
      }
    },

    async update(id, input) {
      const existing = await repository.findById(id)
      if (!existing) throw notFound('Project')
      if (input.slug && input.slug !== existing.slug && (await repository.findBySlug(input.slug))) {
        throw slugConflict()
      }
      try {
        const updated = await repository.update(id, { ...input, updatedAt: new Date().toISOString() })
        if (!updated) throw notFound('Project')
        return toProjectEntity(updated)
      } catch (error) {
        if (isUniqueConstraintError(error)) throw slugConflict()
        throw error
      }
    },

    async remove(id) {
      const existing = await repository.findById(id)
      if (!existing) throw notFound('Project')
      if (!(await repository.remove(id))) throw notFound('Project')
    },
  }
}

let defaultService: ProjectsService | null = null

/** Lazily wired service for Nitro route handlers. */
export function useProjectsService(): ProjectsService {
  if (!defaultService) {
    defaultService = createProjectsService(createProjectsRepository())
  }
  return defaultService
}
