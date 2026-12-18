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
      <p class="eyebrow flex items-center gap-3">
        <span class="text-signal">01</span>
        <span class="h-px w-8 bg-rule" aria-hidden="true" />
        <span>{{ t('admin.nav.dashboard') }}</span>
      </p>
      <h1 class="title mt-4">{{ t('admin.dashboard.title') }}</h1>
      <p class="mt-3 text-ink-muted">{{ t('admin.dashboard.lead') }}</p>
    </header>

    <ul class="mt-10 grid gap-px border-y border-rule bg-rule sm:grid-cols-3">
      <li v-for="card in cards" :key="card.key">
        <NuxtLink
          :to="card.to"
          class="group flex h-full flex-col bg-page p-6 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal"
        >
          <p class="eyebrow">{{ card.title }}</p>
          <p class="mt-4 font-display text-6xl leading-none tracking-tight">{{ card.value }}</p>
          <p class="mt-3 text-sm text-ink-muted">{{ card.detail }}</p>
          <span class="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
            {{ t('admin.dashboard.manage') }}
            <span class="arrow text-signal" aria-hidden="true">&rarr;</span>
          </span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
