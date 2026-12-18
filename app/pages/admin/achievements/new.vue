<script setup lang="ts">
definePageMeta({ layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({ title: () => t('admin.achievements.newTitle') })
</script>

<template>
  <div>
    <NuxtLink
      :to="localePath('/admin/achievements')"
      class="link-draw inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      <span aria-hidden="true">&larr;</span>
      {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="title mt-4">{{ t('admin.achievements.newTitle') }}</h1>
    <div class="mt-8">
      <AdminAchievementForm
        @saved="navigateTo(localePath('/admin/achievements'))"
        @cancel="navigateTo(localePath('/admin/achievements'))"
      />
    </div>
  </div>
</template>
