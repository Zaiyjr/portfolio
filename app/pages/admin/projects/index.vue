<script setup lang="ts">
import type { Project } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const localePath = useLocalePath()
const requestFetch = useRequestFetch()

const { data: projects, refresh, error: loadError } = await useAsyncData(
  'admin-projects',
  () => requestFetch<Project[]>('/api/admin/projects'),
  { default: () => [] },
)

const deletingId = ref<string | null>(null)
const error = ref('')

function pick(text: { lo: string; en: string }) {
  return locale.value === 'en' ? text.en : text.lo
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(locale.value === 'en' ? 'en-US' : 'lo-LA', { year: 'numeric', month: 'short', day: 'numeric' })
}

async function remove(project: Project) {
  if (deletingId.value) return
  if (!window.confirm(t('admin.projects.confirmDelete'))) return
  deletingId.value = project.id
  error.value = ''
  try {
    await $fetch(`/api/admin/projects/${project.id}`, { method: 'DELETE' })
    await refresh()
  } catch {
    error.value = t('admin.form.errors.generic')
  } finally {
    deletingId.value = null
  }
}

useSeoMeta({ title: () => t('admin.projects.title') })
</script>

<template>
  <div>
    <header class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <p class="eyebrow flex items-center gap-3">
          <span class="text-signal">02</span>
          <span class="h-px w-8 bg-rule" aria-hidden="true" />
          <span>{{ t('admin.nav.projects') }}</span>
        </p>
        <h1 class="title mt-4">{{ t('admin.projects.title') }}</h1>
        <p class="mt-3 text-ink-muted">{{ t('admin.projects.lead') }}</p>
      </div>
      <UiButton :to="localePath('/admin/projects/new')">
        {{ t('admin.projects.new') }}
        <span class="arrow" aria-hidden="true">&rarr;</span>
      </UiButton>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 border border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="projects.length === 0" class="mt-10 border border-dashed border-rule bg-surface p-10 text-center text-ink-muted">
      {{ t('admin.projects.empty') }}
    </p>

    <ul v-else class="mt-10 divide-y divide-rule border-y border-rule bg-surface">
      <li v-for="project in projects" :key="project.id" class="flex flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-display text-2xl leading-tight">{{ pick(project.title) }}</h2>
            <UiBadge :variant="project.status === 'published' ? 'signal' : 'default'">
              {{ project.status === 'published' ? t('admin.projects.statusPublished') : t('admin.projects.statusDraft') }}
            </UiBadge>
            <UiBadge v-if="project.featured">
              {{ t('admin.projects.featuredYes') }}
            </UiBadge>
          </div>
          <p class="mt-1.5 truncate font-mono text-[11px] text-ink-muted">
            /{{ project.slug }} &middot; {{ t('admin.projects.sortOrder') }} {{ project.sortOrder }} &middot; {{ t('admin.projects.updated') }} {{ formatDate(project.updatedAt) }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <NuxtLink
            :to="localePath(`/admin/projects/${project.id}`)"
            class="btn btn-secondary min-h-9 px-3 text-xs"
          >
            {{ t('admin.projects.edit') }}
          </NuxtLink>
          <button
            type="button"
            :disabled="deletingId === project.id"
            class="btn btn-ghost min-h-9 px-3 text-xs text-danger hover:bg-danger-soft focus-visible:outline-danger"
            @click="remove(project)"
          >
            {{ deletingId === project.id ? t('admin.projects.deleting') : t('admin.projects.delete') }}
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
