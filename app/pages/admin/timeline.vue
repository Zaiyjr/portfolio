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
  images: [] as string[],
  imageUrlInput: '',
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
  form.images = []
  form.imageUrlInput = ''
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
  form.images = [...item.images]
  form.imageUrlInput = ''
  form.sortOrder = item.sortOrder
  error.value = ''
}

function compressImage(file: File, maxWidth = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas unavailable'))
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

async function onFilesSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  for (const file of files) {
    if (form.images.length >= 6) break
    try {
      const dataUrl = await compressImage(file)
      form.images.push(dataUrl)
    } catch {
      error.value = t('admin.form.errors.generic')
    }
  }
  input.value = ''
}

function addImageUrl() {
  const url = form.imageUrlInput.trim()
  if (!url) return
  if (form.images.length >= 6) {
    error.value = 'Maximum 6 images allowed.'
    return
  }
  if (!/^(?:https?:\/\/|\/)/i.test(url)) {
    error.value = t('admin.form.errors.validation')
    return
  }
  error.value = ''
  form.images.push(url)
  form.imageUrlInput = ''
}

function removeImage(index: number) {
  form.images.splice(index, 1)
}

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''

  const body = {
    period: { lo: form.periodLo.trim(), en: form.periodEn.trim() },
    tag: { lo: form.tagLo.trim(), en: form.tagEn.trim() },
    title: { lo: form.titleLo.trim(), en: form.titleEn.trim() },
    description: { lo: form.descriptionLo.trim(), en: form.descriptionEn.trim() },
    images: form.images,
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
  error.value = ''
  try {
    await $fetch(`/api/admin/timeline/${id}`, { method: 'DELETE' })
    await refresh()
    if (editingId.value === id) resetForm()
  } catch {
    error.value = t('admin.form.errors.generic')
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
        <div class="space-y-3">
          <label for="tl-file" class="field-label">Images (Pick from device or paste URL, max 6)</label>
          <div class="flex flex-wrap items-center gap-2">
            <input
              id="tl-file"
              type="file"
              accept="image/*"
              multiple
              :disabled="form.images.length >= 6"
              class="block text-xs text-ink-muted file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-signal file:px-4 file:py-2 file:text-xs file:font-semibold file:text-page hover:file:bg-signal-strong"
              @change="onFilesSelected"
            >
          </div>
          <div class="flex gap-2">
            <input
              v-model="form.imageUrlInput"
              type="url"
              placeholder="Or paste image URL (https://...)"
              class="field-input font-mono text-xs"
              @keydown.enter.prevent="addImageUrl"
            >
            <button type="button" class="btn btn-secondary shrink-0 px-3 text-xs" @click="addImageUrl">
              Add URL
            </button>
          </div>
          <div v-if="form.images.length" class="grid grid-cols-3 gap-2 pt-1 sm:grid-cols-6">
            <div v-for="(src, idx) in form.images" :key="idx" class="relative overflow-hidden rounded-lg bg-surface-muted">
              <img :src="src" alt="" class="aspect-square w-full object-cover">
              <button
                type="button"
                aria-label="Remove image"
                class="absolute right-1 top-1 flex size-6 cursor-pointer items-center justify-center rounded-full bg-page/85 text-xs text-ink hover:bg-danger"
                @click="removeImage(idx)"
              >
                &times;
              </button>
            </div>
          </div>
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
