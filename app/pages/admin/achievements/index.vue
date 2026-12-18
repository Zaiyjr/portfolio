<script setup lang="ts">
import type { Achievement } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const localePath = useLocalePath()
const requestFetch = useRequestFetch()

const { data: achievements, refresh, error: loadError } = await useAsyncData(
  'admin-achievements',
  () => requestFetch<Achievement[]>('/api/admin/achievements'),
  { default: () => [] },
)

const deletingId = ref<string | null>(null)
const error = ref('')

function pick(text: { lo: string; en: string }) {
  return locale.value === 'en' ? text.en : text.lo
}

async function remove(item: Achievement) {
  if (deletingId.value) return
  if (!window.confirm(t('admin.achievements.confirmDelete'))) return
  deletingId.value = item.id
  error.value = ''
  try {
    await $fetch(`/api/admin/achievements/${item.id}`, { method: 'DELETE' })
    await refresh()
  } catch {
    error.value = t('admin.form.errors.generic')
  } finally {
    deletingId.value = null
  }
}

useSeoMeta({ title: () => t('admin.achievements.title') })
</script>

<template>
  <div>
    <header class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <p class="eyebrow flex items-center gap-3">
          <span class="text-signal">03</span>
          <span class="h-px w-8 bg-rule" aria-hidden="true" />
          <span>{{ t('admin.nav.achievements') }}</span>
        </p>
        <h1 class="title mt-4">{{ t('admin.achievements.title') }}</h1>
        <p class="mt-3 text-ink-muted">{{ t('admin.achievements.lead') }}</p>
      </div>
      <UiButton :to="localePath('/admin/achievements/new')">
        {{ t('admin.achievements.new') }}
        <span class="arrow" aria-hidden="true">&rarr;</span>
      </UiButton>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 border border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="achievements.length === 0" class="mt-10 border border-dashed border-rule bg-surface p-10 text-center text-ink-muted">
      {{ t('admin.achievements.empty') }}
    </p>

    <ul v-else class="mt-10 divide-y divide-rule border-y border-rule bg-surface">
      <li v-for="item in achievements" :key="item.id" class="flex flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-display text-2xl leading-tight">{{ pick(item.title) }}</h2>
            <UiBadge v-if="item.year">{{ item.year }}</UiBadge>
          </div>
          <p class="mt-1.5 text-sm text-ink-muted">
            {{ pick(item.role) }} &middot; {{ pick(item.achievement) }}
          </p>
          <p class="mt-1 font-mono text-[11px] text-ink-subtle">
            {{ t('admin.projects.sortOrder') }} {{ item.sortOrder }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <NuxtLink
            :to="localePath(`/admin/achievements/${item.id}`)"
            class="btn btn-secondary min-h-9 px-3 text-xs"
          >
            {{ t('admin.projects.edit') }}
          </NuxtLink>
          <button
            type="button"
            :disabled="deletingId === item.id"
            class="btn btn-ghost min-h-9 px-3 text-xs text-danger hover:bg-danger-soft focus-visible:outline-danger"
            @click="remove(item)"
          >
            {{ deletingId === item.id ? t('admin.projects.deleting') : t('admin.projects.delete') }}
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
