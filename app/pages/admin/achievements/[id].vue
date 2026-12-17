<script setup lang="ts">
import type { Achievement } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const requestFetch = useRequestFetch()

const { data: achievement, error } = await useAsyncData(
  () => `admin-achievement-${String(route.params.id)}`,
  () => requestFetch<Achievement>(`/api/admin/achievements/${String(route.params.id)}`),
)

if (error.value || !achievement.value) {
  throw createError({ statusCode: 404, statusMessage: 'Achievement not found', fatal: true })
}

useSeoMeta({ title: () => t('admin.achievements.editTitle') })
</script>

<template>
  <div v-if="achievement">
    <NuxtLink
      :to="localePath('/admin/achievements')"
      class="inline-flex rounded-sm text-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
    >
      &larr; {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="mt-4 text-3xl font-semibold tracking-tight">{{ t('admin.achievements.editTitle') }}</h1>
    <div class="mt-8">
      <AdminAchievementForm
        :initial="achievement"
        @saved="navigateTo(localePath('/admin/achievements'))"
        @cancel="navigateTo(localePath('/admin/achievements'))"
      />
    </div>
  </div>
</template>
