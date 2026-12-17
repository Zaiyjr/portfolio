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
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-semibold tracking-tight">{{ t('admin.projects.title') }}</h1>
        <p class="mt-2 text-neutral-600">{{ t('admin.projects.lead') }}</p>
      </div>
      <NuxtLink
        :to="localePath('/admin/projects/new')"
        class="rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
      >
        {{ t('admin.projects.new') }}
      </NuxtLink>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="projects.length === 0" class="mt-8 rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center text-neutral-600">
      {{ t('admin.projects.empty') }}
    </p>

    <ul v-else class="mt-8 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white">
      <li v-for="project in projects" :key="project.id" class="flex flex-wrap items-center justify-between gap-4 p-5">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-semibold tracking-tight">{{ pick(project.title) }}</h2>
            <span
              class="rounded-full px-2.5 py-0.5 text-xs font-medium"
              :class="project.status === 'published' ? 'bg-green-100 text-green-900' : 'bg-neutral-100 text-neutral-700'"
            >
              {{ project.status === 'published' ? t('admin.projects.statusPublished') : t('admin.projects.statusDraft') }}
            </span>
            <span v-if="project.featured" class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
              {{ t('admin.projects.featuredYes') }}
            </span>
          </div>
          <p class="mt-1 truncate text-sm text-neutral-600">
            /{{ project.slug }} &middot; {{ t('admin.projects.sortOrder') }} {{ project.sortOrder }} &middot; {{ t('admin.projects.updated') }} {{ formatDate(project.updatedAt) }}
          </p>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <NuxtLink
            :to="localePath(`/admin/projects/${project.id}`)"
            class="rounded-md border border-neutral-300 px-3 py-1.5 font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            {{ t('admin.projects.edit') }}
          </NuxtLink>
          <button
            type="button"
            :disabled="deletingId === project.id"
            class="rounded-md border border-red-300 px-3 py-1.5 font-medium text-red-800 hover:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-60"
            @click="remove(project)"
          >
            {{ deletingId === project.id ? t('admin.projects.deleting') : t('admin.projects.delete') }}
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
