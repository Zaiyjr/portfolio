<script setup lang="ts">
import type { AchievementDto, ProjectSummaryDto } from '~~/shared/types/dto'

const { t, locale } = useI18n()

const { data: profile } = await usePublicProfile()
const { data: projects } = await useFetch<ProjectSummaryDto[]>('/api/projects', {
  query: computed(() => ({ locale: locale.value, limit: 6 })),
  key: computed(() => `home-projects-${locale.value}`),
  default: () => [],
})
const { data: achievements } = await useFetch<AchievementDto[]>('/api/achievements', {
  query: computed(() => ({ locale: locale.value })),
  key: computed(() => `home-achievements-${locale.value}`),
  default: () => [],
})

useSeoMeta({
  title: () => (profile.value ? `${profile.value.name} — ${profile.value.headline}` : t('home.title')),
  description: () => profile.value?.bio ?? t('home.lead'),
})
</script>

<template>
  <div>
    <HomeHeroSection :profile="profile" />
    <HomeFeaturedProjects :projects="projects" />
    <HomeToolsSection />
    <HomeExperienceTimeline />
    <HomeAchievementsSection :achievements="achievements" />
    <HomeContactCta :profile="profile" />
  </div>
</template>
