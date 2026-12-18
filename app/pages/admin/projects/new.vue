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
      class="link-draw inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      <span aria-hidden="true">&larr;</span>
      {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="title mt-4">{{ t('admin.projects.newTitle') }}</h1>
    <div class="mt-8 max-w-4xl">
      <AdminProjectForm @saved="onSaved" @cancel="navigateTo(localePath('/admin/projects'))" />
    </div>
  </div>
</template>
