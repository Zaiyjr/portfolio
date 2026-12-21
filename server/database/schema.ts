import { sql } from 'drizzle-orm'
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ProjectStatus } from '../../shared/types/entities'
import type { LocalizedText } from '../../shared/utils/localized'

const emptyJsonArray = sql`'[]'`

const timestamps = {
  createdAt: text('created_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
  updatedAt: text('updated_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
}

export const projects = sqliteTable(
  'projects',
  {
    id: text('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    title: text('title', { mode: 'json' }).$type<LocalizedText>().notNull(),
    category: text('category', { mode: 'json' }).$type<LocalizedText>().notNull(),
    summary: text('summary', { mode: 'json' }).$type<LocalizedText>().notNull(),
    description: text('description', { mode: 'json' }).$type<LocalizedText>().notNull(),
    coverImage: text('cover_image'),
    gallery: text('gallery', { mode: 'json' }).$type<string[]>().notNull().default(emptyJsonArray),
    tech: text('tech', { mode: 'json' }).$type<string[]>().notNull().default(emptyJsonArray),
    demoUrl: text('demo_url'),
    repoUrl: text('repo_url'),
    year: integer('year'),
    featured: integer('featured', { mode: 'boolean' }).notNull().default(false),
    status: text('status').$type<ProjectStatus>().notNull().default('draft'),
    sortOrder: integer('sort_order').notNull().default(0),
    ...timestamps,
  },
  (table) => [
    index('projects_status_idx').on(table.status),
    index('projects_featured_idx').on(table.featured),
    index('projects_sort_order_idx').on(table.sortOrder),
  ],
)

export const achievements = sqliteTable(
  'achievements',
  {
    id: text('id').primaryKey(),
    title: text('title', { mode: 'json' }).$type<LocalizedText>().notNull(),
    role: text('role', { mode: 'json' }).$type<LocalizedText>().notNull(),
    achievement: text('achievement', { mode: 'json' }).$type<LocalizedText>().notNull(),
    year: integer('year'),
    sortOrder: integer('sort_order').notNull().default(0),
    ...timestamps,
  },
  (table) => [index('achievements_sort_order_idx').on(table.sortOrder)],
)

/** Singleton row with id = 1. */
export const siteProfile = sqliteTable('site_profile', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  headline: text('headline', { mode: 'json' }).$type<LocalizedText>().notNull(),
  bio: text('bio', { mode: 'json' }).$type<LocalizedText>().notNull(),
  email: text('email').notNull(),
  githubUrl: text('github_url'),
  linkedinUrl: text('linkedin_url'),
  avatarUrl: text('avatar_url'),
  updatedAt: text('updated_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
})

export const timelineEntries = sqliteTable(
  'timeline_entries',
  {
    id: text('id').primaryKey(),
    period: text('period', { mode: 'json' }).$type<LocalizedText>().notNull(),
    tag: text('tag', { mode: 'json' }).$type<LocalizedText>().notNull(),
    title: text('title', { mode: 'json' }).$type<LocalizedText>().notNull(),
    description: text('description', { mode: 'json' }).$type<LocalizedText>().notNull(),
    images: text('images', { mode: 'json' }).$type<string[]>().notNull().default(emptyJsonArray),
    sortOrder: integer('sort_order').notNull().default(0),
    ...timestamps,
  },
  (table) => [index('timeline_entries_sort_order_idx').on(table.sortOrder)],
)

export type ProjectRow = typeof projects.$inferSelect
export type NewProjectRow = typeof projects.$inferInsert
export type AchievementRow = typeof achievements.$inferSelect
export type NewAchievementRow = typeof achievements.$inferInsert
export type SiteProfileRow = typeof siteProfile.$inferSelect
export type NewSiteProfileRow = typeof siteProfile.$inferInsert
export type TimelineEntryRow = typeof timelineEntries.$inferSelect
export type NewTimelineEntryRow = typeof timelineEntries.$inferInsert
