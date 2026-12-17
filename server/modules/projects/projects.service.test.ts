import { describe, expect, it } from 'vitest'
import type { ProjectRow } from '../../database/schema'
import { createProjectsService, toProjectDetail, toProjectSummary } from './projects.service'
import type { ProjectRow as RepoProjectRow, ProjectsRepository } from './projects.repository'

const text = (lo: string, en: string) => ({ lo, en })

function row(overrides: Partial<ProjectRow> = {}): ProjectRow {
  return {
    id: 'p1',
    slug: 'project-one',
    title: text('ໂຄງການໜຶ່ງ', 'Project One'),
    category: text('ເວັບ', 'Web'),
    summary: text('ສະຫຼຸບ', 'Summary'),
    description: text('ລາຍລະອຽດ', 'Description'),
    coverImage: '/images/cover.webp',
    gallery: ['/images/one.webp'],
    tech: ['Nuxt', 'Vue'],
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/example/repo',
    year: 2026,
    featured: true,
    status: 'published',
    sortOrder: 1,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

function fakeRepository(rows: ProjectRow[]): ProjectsRepository & { calls: unknown[] } {
  const calls: unknown[] = []
  return {
    calls,
    async list(filters = {}) {
      calls.push(filters)
      return rows.filter(
        (item) =>
          (!filters.status || item.status === filters.status) &&
          (typeof filters.featured !== 'boolean' || item.featured === filters.featured),
      )
    },
    async findBySlug(slug) {
      return rows.find((item) => item.slug === slug)
    },
  } as ProjectsRepository & { calls: unknown[] }
}

describe('project mappers', () => {
  it('resolves localized fields and keeps non-localized fields', () => {
    const summary = toProjectSummary(row(), 'en')
    expect(summary).toMatchObject({ title: 'Project One', category: 'Web', summary: 'Summary', tech: ['Nuxt', 'Vue'] })
    expect(summary).not.toHaveProperty('description')

    const detail = toProjectDetail(row(), 'lo')
    expect(detail).toMatchObject({ title: 'ໂຄງການໜຶ່ງ', description: 'ລາຍລະອຽດ', gallery: ['/images/one.webp'] })
  })

  it('falls back to Lao when a translation is blank', () => {
    const summary = toProjectSummary(row({ title: { lo: 'ລາວ', en: '  ' } }), 'en')
    expect(summary.title).toBe('ລາວ')
  })
})

describe('projects service', () => {
  it('lists only published projects for the requested locale', async () => {
    const repo = fakeRepository([
      row(),
      row({ id: 'p2', slug: 'draft-one', status: 'draft', featured: false }),
      row({ id: 'p3', slug: 'project-three', featured: false, title: text('ສາມ', 'Three') }),
    ])
    const service = createProjectsService(repo)

    const list = await service.listPublished('en')
    expect(list.map((item) => item.slug)).toEqual(['project-one', 'project-three'])
    expect(list[0]!.title).toBe('Project One')
    expect(repo.calls[0]).toEqual({ status: 'published', featured: undefined, limit: undefined })

    const featured = await service.listPublished('lo', { featured: true, limit: 5 })
    expect(featured.map((item) => item.slug)).toEqual(['project-one'])
    expect(repo.calls[1]).toEqual({ status: 'published', featured: true, limit: 5 })
  })

  it('returns a published project detail by slug', async () => {
    const service = createProjectsService(fakeRepository([row()]))
    await expect(service.getPublishedBySlug('project-one', 'en')).resolves.toMatchObject({
      slug: 'project-one',
      description: 'Description',
    })
  })

  it('hides missing and draft projects behind NOT_FOUND', async () => {
    const service = createProjectsService(fakeRepository([row({ slug: 'secret', status: 'draft' })]))
    await expect(service.getPublishedBySlug('nope', 'en')).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' })
    await expect(service.getPublishedBySlug('secret', 'en')).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

// Type-level guard: the repository row type stays the schema row type.
const _sameRowType: (value: RepoProjectRow) => ProjectRow = (value) => value
void _sameRowType
