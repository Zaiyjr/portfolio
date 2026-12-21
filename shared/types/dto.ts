/** Public API shapes: localized text is already resolved for the requested locale. */
export interface ProjectSummaryDto {
  id: string
  slug: string
  title: string
  category: string
  summary: string
  coverImage: string | null
  tech: string[]
  year: number | null
  featured: boolean
  sortOrder: number
}

export interface ProjectDetailDto extends ProjectSummaryDto {
  description: string
  gallery: string[]
  demoUrl: string | null
  repoUrl: string | null
}

export interface AchievementDto {
  id: string
  title: string
  role: string
  achievement: string
  year: number | null
  sortOrder: number
}

export interface TimelineEntryDto {
  id: string
  period: string
  tag: string
  title: string
  description: string
  images: string[]
  sortOrder: number
}

export interface ProfileDto {
  name: string
  headline: string
  bio: string
  email: string
  githubUrl: string | null
  linkedinUrl: string | null
  avatarUrl: string | null
}

export interface ValidationIssueDto {
  path: string
  message: string
}

export interface ApiErrorPayload {
  code: string
  message?: string
  issues?: ValidationIssueDto[]
}
