import type { LocalizedText } from '../utils/localized'

export type ProjectStatus = 'draft' | 'published'

export interface Project {
  id: string
  slug: string
  title: LocalizedText
  category: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  coverImage: string | null
  gallery: string[]
  tech: string[]
  demoUrl: string | null
  repoUrl: string | null
  year: number | null
  featured: boolean
  status: ProjectStatus
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface Achievement {
  id: string
  title: LocalizedText
  role: LocalizedText
  achievement: LocalizedText
  year: number | null
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface SiteProfile {
  name: string
  headline: LocalizedText
  bio: LocalizedText
  email: string
  githubUrl: string | null
  linkedinUrl: string | null
  avatarUrl: string | null
  updatedAt: string
}

export interface TimelineEntry {
  id: string
  period: LocalizedText
  tag: LocalizedText
  title: LocalizedText
  description: LocalizedText
  images: string[]
  sortOrder: number
  createdAt: string
  updatedAt: string
}
