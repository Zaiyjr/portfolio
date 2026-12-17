<script setup lang="ts">
import type { Achievement, ContactMessage, Project } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
const requestFetch = useRequestFetch()

const { data } = await useAsyncData(
  'admin-dashboard',
  async () => {
    const [projects, achievements, messages] = await Promise.all([
      requestFetch<Project[]>('/api/admin/projects'),
      requestFetch<Achievement[]>('/api/admin/achievements'),
      requestFetch<ContactMessage[]>('/api/admin/messages'),
    ])
    return {
      projects: projects.length,
      published: projects.filter((project) => project.status === 'published').length,
      achievements: achievements.length,
      messages: messages.length,
      unread: messages.filter((message) => !message.readAt).length,
    }
  },
  { default: () => ({ projects: 0, published: 0, achievements: 0, messages: 0, unread: 0 }) },
)

const cards = computed(() => [
  {
    key: 'projects',
    to: localePath('/admin/projects'),
    title: t('admin.dashboard.projects'),
    value: data.value.projects,
    detail: t('admin.dashboard.published', { count: data.value.published }),
  },
  {
    key: 'achievements',
    to: localePath('/admin/achievements'),
    title: t('admin.dashboard.achievements'),
    value: data.value.achievements,
    detail: t('admin.nav.achievements'),
  },
  {
    key: 'messages',
    to: localePath('/admin/messages'),
    title: t('admin.dashboard.messages'),
    value: data.value.messages,
    detail: t('admin.dashboard.unread', { count: data.value.unread }),
  },
])

useSeoMeta({ title: () => t('admin.dashboard.title') })
</script>

<template>
  <div>
    <header class="max-w-2xl">
      <h1 class="text-3xl font-semibold tracking-tight">{{ t('admin.dashboard.title') }}</h1>
      <p class="mt-2 text-neutral-600">{{ t('admin.dashboard.lead') }}</p>
    </header>

    <ul class="mt-8 grid gap-4 sm:grid-cols-3">
      <li v-for="card in cards" :key="card.key">
        <NuxtLink
          :to="card.to"
          class="block h-full rounded-lg border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        >
          <p class="text-sm font-medium text-neutral-600">{{ card.title }}</p>
          <p class="mt-3 text-4xl font-semibold tabular-nums tracking-tight">{{ card.value }}</p>
          <p class="mt-2 text-sm text-neutral-600">{{ card.detail }}</p>
          <span class="mt-4 inline-block text-sm font-medium">{{ t('admin.dashboard.manage') }} &rarr;</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
