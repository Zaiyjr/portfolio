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
      class="inline-flex rounded-sm text-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
    >
      &larr; {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="mt-4 text-3xl font-semibold tracking-tight">{{ t('admin.achievements.newTitle') }}</h1>
    <div class="mt-8">
      <AdminAchievementForm
        @saved="navigateTo(localePath('/admin/achievements'))"
        @cancel="navigateTo(localePath('/admin/achievements'))"
      />
    </div>
  </div>
</template>
