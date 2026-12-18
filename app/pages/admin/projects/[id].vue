<script setup lang="ts">
import type { Project } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const requestFetch = useRequestFetch()

const { data: project, error } = await useAsyncData(
  () => `admin-project-${String(route.params.id)}`,
  () => requestFetch<Project>(`/api/admin/projects/${String(route.params.id)}`),
)

if (error.value || !project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

async function onSaved() {
  await navigateTo(localePath('/admin/projects'))
}

useSeoMeta({ title: () => t('admin.projects.editTitle') })
</script>

<template>
  <div v-if="project">
    <NuxtLink
      :to="localePath('/admin/projects')"
      class="link-draw inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      <span aria-hidden="true">&larr;</span>
      {{ t('admin.projects.back') }}
    </NuxtLink>
    <div class="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h1 class="title">{{ t('admin.projects.editTitle') }}</h1>
      <p class="font-mono text-xs text-ink-muted">/{{ project.slug }}</p>
    </div>
    <div class="mt-8 max-w-4xl">
      <AdminProjectForm :initial="project" @saved="onSaved" @cancel="navigateTo(localePath('/admin/projects'))" />
    </div>
  </div>
</template>
