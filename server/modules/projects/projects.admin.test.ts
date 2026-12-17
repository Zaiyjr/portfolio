import { describe, expect, it } from 'vitest'
import type { ProjectRow, NewProjectRow } from '../../database/schema'
import { createProjectsService } from './projects.service'
import type { ProjectChanges, ProjectsRepository } from './projects.repository'

const text = (lo: string, en: string) => ({ lo, en })

function row(overrides: Partial<ProjectRow> = {}): ProjectRow {
  return {
    id: 'p1',
    slug: 'project-one',
    title: text('ໜຶ່ງ', 'One'),
    category: text('ເວັບ', 'Web'),
    summary: text('ສະຫຼຸບ', 'Summary'),
    description: text('ລາຍລະອຽດ', 'Description'),
    coverImage: null,
    gallery: [],
    tech: [],
    demoUrl: null,
    repoUrl: null,
    year: 2026,
    featured: false,
    status: 'draft',
    sortOrder: 0,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

function fakeRepository(initial: ProjectRow[] = []) {
  const rows = [...initial]
  const repo: ProjectsRepository = {
    async list(filters = {}) {
      return rows.filter(
        (item) =>
          (!filters.status || item.status === filters.status) &&
          (typeof filters.featured !== 'boolean' || item.featured === filters.featured),
      )
    },
    async findBySlug(slug) {
      return rows.find((item) => item.slug === slug)
    },
    async findById(id) {
      return rows.find((item) => item.id === id)
    },
    async create(values: NewProjectRow) {
      const created = { ...values, createdAt: values.createdAt!, updatedAt: values.updatedAt! } as ProjectRow
      rows.push(created)
      return created
    },
    async update(id: string, values: ProjectChanges) {
      const index = rows.findIndex((item) => item.id === id)
      if (index === -1) return undefined
      rows[index] = { ...rows[index]!, ...values } as ProjectRow
      return rows[index]
    },
    async remove(id) {
      const index = rows.findIndex((item) => item.id === id)
      if (index === -1) return false
      rows.splice(index, 1)
      return true
    },
  }
  return { repo, rows }
}

const input = {
  slug: 'new-project',
  title: text('ໂຄງການໃໝ່', 'New Project'),
  category: text('ເວັບ', 'Web'),
  summary: text('ສະຫຼຸບ', 'Summary'),
  description: text('ລາຍລະອຽດ', 'Description'),
  coverImage: null,
  gallery: [],
  tech: ['Nuxt'],
  demoUrl: null,
  repoUrl: null,
  year: 2026,
  featured: false,
  status: 'draft' as const,
  sortOrder: 0,
}

describe('projects admin service', () => {
  it('lists all projects including drafts and returns one by id', async () => {
    const { repo } = fakeRepository([row(), row({ id: 'p2', slug: 'two', status: 'published' })])
    const service = createProjectsService(repo)

    expect((await service.listAll()).map((item) => item.id)).toHaveLength(2)
    await expect(service.getById('p2')).resolves.toMatchObject({ slug: 'two', title: { lo: 'ໜຶ່ງ' } })
    await expect(service.getById('missing')).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' })
  })

  it('creates a project with an id and timestamps and rejects duplicate slugs', async () => {
    const { repo } = fakeRepository([row()])
    const service = createProjectsService(repo)

    const created = await service.create(input)
    expect(created).toMatchObject({ slug: 'new-project', status: 'draft', createdAt: expect.any(String) })
    expect(created.id).toBeTruthy()

    await expect(service.create(input)).rejects.toMatchObject({ statusCode: 409, code: 'CONFLICT' })
  })

  it('updates a project, enforces unique slugs and 404s for unknown ids', async () => {
    const { repo, rows } = fakeRepository([row(), row({ id: 'p2', slug: 'other' })])
    const service = createProjectsService(repo)

    const updated = await service.update('p1', { featured: true, title: text('ອັບເດດ', 'Updated') })
    expect(updated).toMatchObject({ featured: true, title: { lo: 'ອັບເດດ' } })

    await expect(service.update('p1', { slug: 'other' })).rejects.toMatchObject({ code: 'CONFLICT' })
    await expect(service.update('missing', { featured: true })).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(rows).toHaveLength(2)
  })

  it('deletes a project or reports 404', async () => {
    const { repo, rows } = fakeRepository([row()])
    const service = createProjectsService(repo)

    await service.remove('p1')
    expect(rows).toHaveLength(0)
    await expect(service.remove('p1')).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})
