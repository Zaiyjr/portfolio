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
      class="inline-flex rounded-sm text-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
    >
      &larr; {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="mt-4 text-3xl font-semibold tracking-tight">{{ t('admin.projects.editTitle') }}</h1>
    <p class="mt-1 text-sm text-neutral-600">/{{ project.slug }}</p>
    <div class="mt-8">
      <AdminProjectForm :initial="project" @saved="onSaved" @cancel="navigateTo(localePath('/admin/projects'))" />
    </div>
  </div>
</template>
