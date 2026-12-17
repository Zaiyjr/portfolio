<script setup lang="ts">
definePageMeta({ layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()

async function onSaved() {
  await navigateTo(localePath('/admin/projects'))
}

useSeoMeta({ title: () => t('admin.projects.newTitle') })
</script>

<template>
  <div>
    <NuxtLink
      :to="localePath('/admin/projects')"
      class="inline-flex rounded-sm text-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
    >
      &larr; {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="mt-4 text-3xl font-semibold tracking-tight">{{ t('admin.projects.newTitle') }}</h1>
    <div class="mt-8">
      <AdminProjectForm @saved="onSaved" @cancel="navigateTo(localePath('/admin/projects'))" />
    </div>
  </div>
</template>
