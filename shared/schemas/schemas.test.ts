import { describe, expect, it } from 'vitest'
import { achievementInputSchema } from './achievement'
import { loginSchema } from './auth'
import { contactInputSchema, contactMessageUpdateSchema } from './contact'
import { profileUpdateSchema } from './profile'
import { projectInputSchema, projectListQuerySchema, projectUpdateSchema } from './project'

const t = (lo: string, en: string) => ({ lo, en })

describe('projectInputSchema', () => {
  const valid = {
    slug: 'My-Project',
    title: t('ໂຄງການ', 'Project'),
    category: t('ເວັບ', 'Web'),
    summary: t('ສະຫຼຸບ', 'Summary'),
    description: t('ລາຍລະອຽດ', 'Description'),
  }

  it('normalizes slug, blanks and defaults', () => {
    const parsed = projectInputSchema.parse({
      ...valid,
      demoUrl: '  ',
      repoUrl: 'https://github.com/example/repo',
      year: '',
      coverImage: '',
    })
    expect(parsed.slug).toBe('my-project')
    expect(parsed.demoUrl).toBeNull()
    expect(parsed.repoUrl).toBe('https://github.com/example/repo')
    expect(parsed.year).toBeNull()
    expect(parsed.coverImage).toBeNull()
    expect(parsed.status).toBe('draft')
    expect(parsed.gallery).toEqual([])
    expect(parsed.featured).toBe(false)
  })

  it('rejects bad slugs, non-http links and missing translations', () => {
    expect(projectInputSchema.safeParse({ ...valid, slug: 'Bad Slug' }).success).toBe(false)
    expect(projectInputSchema.safeParse({ ...valid, demoUrl: 'javascript:alert(1)' }).success).toBe(false)
    expect(projectInputSchema.safeParse({ ...valid, title: { lo: 'ລາວ' } }).success).toBe(false)
    expect(projectInputSchema.safeParse({ ...valid, extra: true }).success).toBe(false)
  })

  it('rejects empty update payloads', () => {
    expect(projectUpdateSchema.safeParse({}).success).toBe(false)
    expect(projectUpdateSchema.safeParse({ featured: true }).success).toBe(true)
  })

  it('coerces list query values', () => {
    expect(projectListQuerySchema.parse({})).toMatchObject({ locale: 'lo', limit: 50 })
    expect(projectListQuerySchema.parse({ locale: 'en', featured: 'true', limit: '5' })).toMatchObject({
      locale: 'en',
      featured: true,
      limit: 5,
    })
    expect(projectListQuerySchema.safeParse({ locale: 'fr' }).success).toBe(false)
  })
})

describe('contactInputSchema', () => {
  const valid = {
    name: 'Somchai',
    email: 'somchai@example.com',
    subject: 'Hello',
    message: 'I would like to work with you.',
  }

  it('accepts a valid message and defaults locale', () => {
    expect(contactInputSchema.parse(valid)).toMatchObject({ locale: 'lo', website: '' })
  })

  it('rejects bad email, short message and filled honeypot', () => {
    expect(contactInputSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false)
    expect(contactInputSchema.safeParse({ ...valid, message: 'short' }).success).toBe(false)
    expect(contactInputSchema.safeParse({ ...valid, website: 'https://spam.example' }).success).toBe(false)
  })

  it('validates mark-read payloads', () => {
    expect(contactMessageUpdateSchema.safeParse({ read: true }).success).toBe(true)
    expect(contactMessageUpdateSchema.safeParse({ read: 'yes' }).success).toBe(false)
  })
})

describe('profile, achievement and auth schemas', () => {
  it('validates profile updates', () => {
    const parsed = profileUpdateSchema.parse({
      name: 'Somchai',
      headline: t('ນັກພັດທະນາ', 'Developer'),
      bio: t('ສະບາຍດີ', 'Hello'),
      email: 'me@example.com',
      githubUrl: '',
    })
    expect(parsed.githubUrl).toBeNull()
    expect(profileUpdateSchema.safeParse({ ...parsed, email: 'bad' }).success).toBe(false)
  })

  it('validates achievement inputs', () => {
    const parsed = achievementInputSchema.parse({
      title: t('ລາງວັນ', 'Award'),
      role: t('ນັກພັດທະນາ', 'Developer'),
      achievement: t('ທີ 1', '1st place'),
      year: '2025',
    })
    expect(parsed.year).toBe(2025)
    expect(parsed.sortOrder).toBe(0)
  })

  it('validates login payloads', () => {
    expect(loginSchema.safeParse({ email: 'admin@example.com', password: 'longenough' }).success).toBe(true)
    expect(loginSchema.safeParse({ email: 'admin@example.com', password: 'short' }).success).toBe(false)
  })
})
