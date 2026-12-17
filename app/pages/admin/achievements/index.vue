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
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-semibold tracking-tight">{{ t('admin.achievements.title') }}</h1>
        <p class="mt-2 text-neutral-600">{{ t('admin.achievements.lead') }}</p>
      </div>
      <NuxtLink
        :to="localePath('/admin/achievements/new')"
        class="rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
      >
        {{ t('admin.achievements.new') }}
      </NuxtLink>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="achievements.length === 0" class="mt-8 rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center text-neutral-600">
      {{ t('admin.achievements.empty') }}
    </p>

    <ul v-else class="mt-8 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white">
      <li v-for="item in achievements" :key="item.id" class="flex flex-wrap items-center justify-between gap-4 p-5">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-semibold tracking-tight">{{ pick(item.title) }}</h2>
            <span v-if="item.year" class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">{{ item.year }}</span>
          </div>
          <p class="mt-1 text-sm text-neutral-600">{{ pick(item.role) }} &middot; {{ pick(item.achievement) }}</p>
          <p class="mt-1 text-xs text-neutral-500">{{ t('admin.projects.sortOrder') }} {{ item.sortOrder }}</p>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <NuxtLink
            :to="localePath(`/admin/achievements/${item.id}`)"
            class="rounded-md border border-neutral-300 px-3 py-1.5 font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            {{ t('admin.projects.edit') }}
          </NuxtLink>
          <button
            type="button"
            :disabled="deletingId === item.id"
            class="rounded-md border border-red-300 px-3 py-1.5 font-medium text-red-800 hover:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-60"
            @click="remove(item)"
          >
            {{ deletingId === item.id ? t('admin.projects.deleting') : t('admin.projects.delete') }}
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
