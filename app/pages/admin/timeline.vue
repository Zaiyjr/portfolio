<script setup lang="ts">
import type { TimelineEntry } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const requestFetch = useRequestFetch()

const { data: items, refresh } = await useAsyncData(
  'admin-timeline',
  () => requestFetch<TimelineEntry[]>('/api/admin/timeline'),
  { default: () => [] },
)

const editingId = ref<string | null>(null)
const pending = ref(false)
const error = ref('')

const form = reactive({
  periodLo: '',
  periodEn: '',
  tagLo: '',
  tagEn: '',
  titleLo: '',
  titleEn: '',
  descriptionLo: '',
  descriptionEn: '',
  imagesText: '',
  sortOrder: 0,
})

function resetForm() {
  editingId.value = null
  form.periodLo = ''
  form.periodEn = ''
  form.tagLo = ''
  form.tagEn = ''
  form.titleLo = ''
  form.titleEn = ''
  form.descriptionLo = ''
  form.descriptionEn = ''
  form.imagesText = ''
  form.sortOrder = items.value.length
  error.value = ''
}

function startEdit(item: TimelineEntry) {
  editingId.value = item.id
  form.periodLo = item.period.lo
  form.periodEn = item.period.en
  form.tagLo = item.tag.lo
  form.tagEn = item.tag.en
  form.titleLo = item.title.lo
  form.titleEn = item.title.en
  form.descriptionLo = item.description.lo
  form.descriptionEn = item.description.en
  form.imagesText = item.images.join('\n')
  form.sortOrder = item.sortOrder
  error.value = ''
}

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''

  const images = form.imagesText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const body = {
    period: { lo: form.periodLo.trim(), en: form.periodEn.trim() },
    tag: { lo: form.tagLo.trim(), en: form.tagEn.trim() },
    title: { lo: form.titleLo.trim(), en: form.titleEn.trim() },
    description: { lo: form.descriptionLo.trim(), en: form.descriptionEn.trim() },
    images,
    sortOrder: Number(form.sortOrder) || 0,
  }

  try {
    if (editingId.value) {
      await $fetch(`/api/admin/timeline/${editingId.value}`, { method: 'PATCH', body })
    } else {
      await $fetch('/api/admin/timeline', { method: 'POST', body })
    }
    await refresh()
    resetForm()
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode
    error.value = statusCode === 422 ? t('admin.form.errors.validation') : t('admin.form.errors.generic')
  } finally {
    pending.value = false
  }
}

async function onDelete(id: string) {
  if (pending.value) return
  pending.value = true
  try {
    await $fetch(`/api/admin/timeline/${id}`, { method: 'DELETE' })
    await refresh()
    if (editingId.value === id) resetForm()
  } finally {
    pending.value = false
  }
}

function pick(text: { lo: string; en: string }) {
  return locale.value === 'en' ? (text.en || text.lo) : (text.lo || text.en)
}

useSeoMeta({ title: () => t('admin.nav.timeline') })
</script>

<template>
  <div class="space-y-12">
    <header class="max-w-2xl">
      <p class="eyebrow flex items-center gap-3">
        <span class="text-signal">05</span>
        <span class="h-px w-8 bg-rule" aria-hidden="true" />
        <span>{{ t('admin.nav.timeline') }}</span>
      </p>
      <h1 class="title mt-4">{{ t('admin.nav.timeline') }}</h1>
    </header>

    <form class="card max-w-3xl space-y-5 p-5 sm:p-6" @submit.prevent="onSubmit">
      <div v-if="error" role="alert" class="border border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
        {{ error }}
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label for="tl-period-lo" class="field-label">Period (LO)</label>
          <input id="tl-period-lo" v-model="form.periodLo" type="text" required maxlength="80" placeholder="2026" class="field-input mt-1.5">
        </div>
        <div>
          <label for="tl-period-en" class="field-label">Period (EN)</label>
          <input id="tl-period-en" v-model="form.periodEn" type="text" required maxlength="80" placeholder="2026" class="field-input mt-1.5">
        </div>

        <div>
          <label for="tl-tag-lo" class="field-label">Tag (LO)</label>
          <input id="tl-tag-lo" v-model="form.tagLo" type="text" required maxlength="80" placeholder="ຝຶກງານ" class="field-input mt-1.5">
        </div>
        <div>
          <label for="tl-tag-en" class="field-label">Tag (EN)</label>
          <input id="tl-tag-en" v-model="form.tagEn" type="text" required maxlength="80" placeholder="Internship" class="field-input mt-1.5">
        </div>

        <div>
          <label for="tl-title-lo" class="field-label">Title (LO)</label>
          <input id="tl-title-lo" v-model="form.titleLo" type="text" required maxlength="200" class="field-input mt-1.5">
        </div>
        <div>
          <label for="tl-title-en" class="field-label">Title (EN)</label>
          <input id="tl-title-en" v-model="form.titleEn" type="text" required maxlength="200" class="field-input mt-1.5">
        </div>

        <div>
          <label for="tl-desc-lo" class="field-label">Description (LO)</label>
          <textarea id="tl-desc-lo" v-model="form.descriptionLo" rows="3" maxlength="2000" class="field-input mt-1.5" />
        </div>
        <div>
          <label for="tl-desc-en" class="field-label">Description (EN)</label>
          <textarea id="tl-desc-en" v-model="form.descriptionEn" rows="3" maxlength="2000" class="field-input mt-1.5" />
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem]">
        <div>
          <label for="tl-images" class="field-label">Image URLs (1 per line)</label>
          <textarea id="tl-images" v-model="form.imagesText" rows="2" placeholder="https://..." class="field-input mt-1.5 font-mono text-xs" />
        </div>
        <div>
          <label for="tl-order" class="field-label">Sort Order</label>
          <input id="tl-order" v-model.number="form.sortOrder" type="number" min="0" max="9999" class="field-input mt-1.5">
        </div>
      </div>

      <div class="flex flex-wrap gap-3">
        <button type="submit" :disabled="pending" class="btn btn-primary">
          {{ editingId ? 'Update' : 'Add Timeline' }}
        </button>
        <button v-if="editingId" type="button" class="btn btn-secondary" @click="resetForm">
          Cancel
        </button>
      </div>
    </form>

    <ul v-if="items.length" class="max-w-3xl divide-y divide-rule border-y border-rule">
      <li v-for="item in items" :key="item.id" class="flex flex-wrap items-center justify-between gap-4 py-4">
        <div class="min-w-0 flex-1">
          <p class="font-mono text-xs text-signal">
            {{ pick(item.period) }} &middot; {{ pick(item.tag) }} (#{{ item.sortOrder }})
          </p>
          <p class="mt-1 font-medium text-ink">{{ pick(item.title) }}</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-secondary px-3 py-1.5 text-xs" @click="startEdit(item)">
            Edit
          </button>
          <button type="button" class="btn btn-ghost px-3 py-1.5 text-xs text-danger" @click="onDelete(item.id)">
            Delete
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
