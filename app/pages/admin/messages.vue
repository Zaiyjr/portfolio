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
    <header class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <p class="eyebrow flex items-center gap-3">
          <span class="text-signal">05</span>
          <span class="h-px w-8 bg-rule" aria-hidden="true" />
          <span>{{ t('admin.nav.messages') }}</span>
        </p>
        <h1 class="title mt-4">{{ t('admin.messages.title') }}</h1>
        <p class="mt-3 text-ink-muted">{{ t('admin.messages.lead') }}</p>
      </div>
      <div
        class="flex border border-rule bg-surface p-1"
        role="group"
        :aria-label="t('admin.messages.filterLabel')"
      >
        <button
          type="button"
          class="min-h-10 px-3 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          :class="filter === 'all' ? 'bg-ink text-paper-50' : 'text-ink-muted hover:bg-surface-muted hover:text-ink'"
          :aria-pressed="filter === 'all' ? 'true' : 'false'"
          @click="filter = 'all'"
        >
          {{ t('admin.messages.filterAll', { count: messages.length }) }}
        </button>
        <button
          type="button"
          class="min-h-10 px-3 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          :class="filter === 'unread' ? 'bg-ink text-paper-50' : 'text-ink-muted hover:bg-surface-muted hover:text-ink'"
          :aria-pressed="filter === 'unread' ? 'true' : 'false'"
          @click="filter = 'unread'"
        >
          {{ t('admin.messages.filterUnread', { count: unreadCount }) }}
        </button>
      </div>
    </header>

    <div v-if="error || loadError" role="alert" class="mt-6 border border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
      {{ error || t('admin.form.errors.generic') }}
    </div>

    <p v-if="visibleMessages.length === 0" class="mt-10 border border-dashed border-rule bg-surface p-10 text-center text-ink-muted">
      {{ filter === 'unread' && messages.length > 0 ? t('admin.messages.emptyUnread') : t('admin.messages.empty') }}
    </p>

    <ul v-else class="mt-10 space-y-4">
      <li v-for="message in visibleMessages" :key="message.id">
        <article
          class="border bg-surface p-5 sm:p-6"
          :class="message.readAt ? 'border-rule' : 'border-ink'"
        >
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <UiBadge v-if="!message.readAt" variant="signal">
                  {{ t('admin.messages.unread') }}
                </UiBadge>
                <UiBadge class="uppercase">
                  {{ message.locale }}
                </UiBadge>
                <h2 class="font-display text-2xl leading-tight" :class="message.readAt ? '' : 'font-medium'">
                  {{ message.subject }}
                </h2>
              </div>
              <p class="mt-2 text-sm text-ink-muted">
                {{ t('admin.messages.from') }}
                <span class="font-medium text-ink">{{ message.name }}</span>
                &lt;<a :href="`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`" class="link">{{ message.email }}</a>&gt;
                &middot; {{ formatDate(message.createdAt) }}
              </p>
            </div>
            <button
              type="button"
              :disabled="pendingId === message.id"
              class="btn btn-secondary min-h-9 shrink-0 px-3 text-xs"
              @click="toggleRead(message)"
            >
              {{ message.readAt ? t('admin.messages.markUnread') : t('admin.messages.markRead') }}
            </button>
          </div>
          <p class="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink">
            {{ message.message }}
          </p>
        </article>
      </li>
    </ul>
  </div>
</template>
