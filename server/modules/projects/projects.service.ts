import type { ProjectDetailDto, ProjectSummaryDto } from '../../../shared/types/dto'
import type { AppLocale } from '../../../shared/utils/localized'
import { resolveLocalized } from '../../../shared/utils/localized'
import { notFound } from '../../core/errors'
import type { ProjectRow } from '../../database/schema'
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

export interface ProjectsService {
  listPublished(locale: AppLocale, options?: { featured?: boolean; limit?: number }): Promise<ProjectSummaryDto[]>
  getPublishedBySlug(slug: string, locale: AppLocale): Promise<ProjectDetailDto>
}

export function createProjectsService(repository: ProjectsRepository): ProjectsService {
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
