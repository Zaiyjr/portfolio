<script setup lang="ts">
import type { ContactMessage } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const requestFetch = useRequestFetch()

const { data: messages, refresh, error: loadError } = await useAsyncData(
  'admin-messages',
  () => requestFetch<ContactMessage[]>('/api/admin/messages', { query: { limit: 100 } }),
  { default: () => [] },
)

const pendingId = ref<string | null>(null)
const error = ref('')
const filter = ref<'all' | 'unread'>('all')

const unreadCount = computed(() => messages.value.filter((message) => !message.readAt).length)
const visibleMessages = computed(() =>
  filter.value === 'unread' ? messages.value.filter((message) => !message.readAt) : messages.value,
)

function formatDate(value: string) {
  return new Date(value).toLocaleString(locale.value === 'en' ? 'en-US' : 'lo-LA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

async function toggleRead(message: ContactMessage) {
  if (pendingId.value) return
  pendingId.value = message.id
  error.value = ''
  try {
    await $fetch(`/api/admin/messages/${message.id}`, {
      method: 'PATCH',
      body: { read: !message.readAt },
    })
    await refresh()
  } catch {
    error.value = t('admin.form.errors.generic')
  } finally {
    pendingId.value = null
  }
}

useSeoMeta({ title: () => t('admin.messages.title') })
</script>

<template>
  <div>
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-semibold tracking-tight">{{ t('admin.messages.title') }}</h1>
        <p class="mt-2 text-neutral-600">{{ t('admin.messages.lead') }}</p>
      </div>
      <div class="flex rounded-md border border-neutral-300 bg-white p-1 text-sm" role="group" :aria-label="t('admin.messages.filterLabel')">
        <button
          type="button"
          class="rounded px-3 py-1.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          :class="filter === 'all' ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-100'"
          :aria-pressed="filter === 'all' ? 'true' : 'false'"
          @click="filter = 'all'"
        >
          {{ t('admin.messages.filterAll', { count: messages.length }) }}
        </button>
        <button
          type="button"
          class="rounded px-3 py-1.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          :class="filter === 'unread' ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-100'"
          :aria-pressed="filter === 'unread' ? 'true' : 'false'"
          @click="filter = 'unread'"
        >
          {{ t('admin.messages.filterUnread', { count: unreadCount }) }}
        </button>
      </div>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="visibleMessages.length === 0" class="mt-8 rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center text-neutral-600">
      {{ filter === 'unread' && messages.length > 0 ? t('admin.messages.emptyUnread') : t('admin.messages.empty') }}
    </p>

    <ul v-else class="mt-8 space-y-4">
      <li v-for="message in visibleMessages" :key="message.id">
        <article
          class="rounded-lg border bg-white p-5"
          :class="message.readAt ? 'border-neutral-200' : 'border-neutral-950'"
        >
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span v-if="!message.readAt" class="rounded-full bg-neutral-950 px-2.5 py-0.5 text-xs font-medium text-white">
                  {{ t('admin.messages.unread') }}
                </span>
                <span class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium uppercase text-neutral-700">
                  {{ message.locale }}
                </span>
                <h2 class="font-semibold tracking-tight" :class="message.readAt ? '' : 'font-bold'">
                  {{ message.subject }}
                </h2>
              </div>
              <p class="mt-1.5 text-sm text-neutral-600">
                {{ t('admin.messages.from') }}
                <span class="font-medium text-neutral-900">{{ message.name }}</span>
                &lt;<a :href="`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`" class="rounded-sm underline underline-offset-4 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950">{{ message.email }}</a>&gt;
                &middot; {{ formatDate(message.createdAt) }}
              </p>
            </div>
            <button
              type="button"
              :disabled="pendingId === message.id"
              class="shrink-0 rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:opacity-60"
              @click="toggleRead(message)"
            >
              {{ message.readAt ? t('admin.messages.markUnread') : t('admin.messages.markRead') }}
            </button>
          </div>
          <p class="mt-4 whitespace-pre-line text-sm leading-relaxed text-neutral-800">
            {{ message.message }}
          </p>
        </article>
      </li>
    </ul>
  </div>
</template>
