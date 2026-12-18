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
      class="link-draw inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      <span aria-hidden="true">&larr;</span>
      {{ t('admin.projects.back') }}
    </NuxtLink>
    <h1 class="title mt-4">{{ t('admin.achievements.editTitle') }}</h1>
    <div class="mt-8">
      <AdminAchievementForm
        :initial="achievement"
        @saved="navigateTo(localePath('/admin/achievements'))"
        @cancel="navigateTo(localePath('/admin/achievements'))"
      />
    </div>
  </div>
</template>
