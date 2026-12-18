<script setup lang="ts">
import type { Project, ProjectStatus } from '~~/shared/types'

const props = defineProps<{
  initial?: Project | null
}>()

const emit = defineEmits<{
  saved: [project: Project]
  cancel: []
}>()

const { t } = useI18n()

function emptyForm() {
  return {
    slug: '',
    titleLo: '',
    titleEn: '',
    categoryLo: '',
    categoryEn: '',
    summaryLo: '',
    summaryEn: '',
    descriptionLo: '',
    descriptionEn: '',
    tech: '',
    coverImage: '',
    gallery: '',
    demoUrl: '',
    repoUrl: '',
    year: '',
    featured: false,
    status: 'draft' as ProjectStatus,
    sortOrder: '0',
  }
}

function fromProject(project: Project) {
  return {
    slug: project.slug,
    titleLo: project.title.lo,
    titleEn: project.title.en,
    categoryLo: project.category.lo,
    categoryEn: project.category.en,
    summaryLo: project.summary.lo,
    summaryEn: project.summary.en,
    descriptionLo: project.description.lo,
    descriptionEn: project.description.en,
    tech: project.tech.join(', '),
    coverImage: project.coverImage ?? '',
    gallery: project.gallery.join('\n'),
    demoUrl: project.demoUrl ?? '',
    repoUrl: project.repoUrl ?? '',
    year: project.year?.toString() ?? '',
    featured: project.featured,
    status: project.status,
    sortOrder: String(project.sortOrder),
  }
}

const form = reactive(props.initial ? fromProject(props.initial) : emptyForm())
const pending = ref(false)
const error = ref('')

function splitList(value: string, separator: RegExp) {
  return value.split(separator).map((item) => item.trim()).filter(Boolean)
}

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''

  const payload = {
    slug: form.slug.trim().toLowerCase(),
    title: { lo: form.titleLo.trim(), en: form.titleEn.trim() },
    category: { lo: form.categoryLo.trim(), en: form.categoryEn.trim() },
    summary: { lo: form.summaryLo.trim(), en: form.summaryEn.trim() },
    description: { lo: form.descriptionLo.trim(), en: form.descriptionEn.trim() },
    tech: splitList(form.tech, /,/),
    coverImage: form.coverImage.trim() || null,
    gallery: splitList(form.gallery, /\r?\n/),
    demoUrl: form.demoUrl.trim() || null,
    repoUrl: form.repoUrl.trim() || null,
    year: form.year.trim() ? Number(form.year) : null,
    featured: form.featured,
    status: form.status,
    sortOrder: Number(form.sortOrder || 0),
  }

  try {
    const saved = props.initial
      ? await $fetch<Project>(`/api/admin/projects/${props.initial.id}`, { method: 'PATCH', body: payload })
      : await $fetch<Project>('/api/admin/projects', { method: 'POST', body: payload })
    emit('saved', saved)
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode
    if (statusCode === 409) error.value = t('admin.form.errors.slugTaken')
    else if (statusCode === 422) error.value = t('admin.form.errors.validation')
    else error.value = t('admin.form.errors.generic')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <form class="space-y-8" @submit.prevent="onSubmit">
    <div
      v-if="error"
      role="alert"
      class="border border-danger bg-danger-soft px-4 py-3 text-sm text-danger"
    >
      {{ error }}
    </div>

    <section class="card grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
      <div class="sm:col-span-2">
        <label for="project-slug" class="field-label">{{ t('admin.form.fields.slug') }}</label>
        <input id="project-slug" v-model="form.slug" name="slug" type="text" required maxlength="80" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-title-lo" class="field-label">{{ t('admin.form.fields.title') }} ({{ t('admin.form.lo') }})</label>
        <input id="project-title-lo" v-model="form.titleLo" name="titleLo" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>
      <div>
        <label for="project-title-en" class="field-label">{{ t('admin.form.fields.title') }} ({{ t('admin.form.en') }})</label>
        <input id="project-title-en" v-model="form.titleEn" name="titleEn" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-category-lo" class="field-label">{{ t('admin.form.fields.category') }} ({{ t('admin.form.lo') }})</label>
        <input id="project-category-lo" v-model="form.categoryLo" name="categoryLo" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>
      <div>
        <label for="project-category-en" class="field-label">{{ t('admin.form.fields.category') }} ({{ t('admin.form.en') }})</label>
        <input id="project-category-en" v-model="form.categoryEn" name="categoryEn" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-summary-lo" class="field-label">{{ t('admin.form.fields.summary') }} ({{ t('admin.form.lo') }})</label>
        <textarea id="project-summary-lo" v-model="form.summaryLo" name="summaryLo" rows="3" required maxlength="400" class="field-input mt-1.5" />
      </div>
      <div>
        <label for="project-summary-en" class="field-label">{{ t('admin.form.fields.summary') }} ({{ t('admin.form.en') }})</label>
        <textarea id="project-summary-en" v-model="form.summaryEn" name="summaryEn" rows="3" required maxlength="400" class="field-input mt-1.5" />
      </div>

      <div>
        <label for="project-description-lo" class="field-label">{{ t('admin.form.fields.description') }} ({{ t('admin.form.lo') }})</label>
        <textarea id="project-description-lo" v-model="form.descriptionLo" name="descriptionLo" rows="7" required maxlength="5000" class="field-input mt-1.5" />
      </div>
      <div>
        <label for="project-description-en" class="field-label">{{ t('admin.form.fields.description') }} ({{ t('admin.form.en') }})</label>
        <textarea id="project-description-en" v-model="form.descriptionEn" name="descriptionEn" rows="7" required maxlength="5000" class="field-input mt-1.5" />
      </div>
    </section>

    <section class="card grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
      <div class="sm:col-span-2">
        <label for="project-tech" class="field-label">{{ t('admin.form.fields.tech') }}</label>
        <input id="project-tech" v-model="form.tech" name="tech" type="text" class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-cover" class="field-label">{{ t('admin.form.fields.coverImage') }}</label>
        <input id="project-cover" v-model="form.coverImage" name="coverImage" type="text" placeholder="/images/cover.webp" class="field-input mt-1.5">
      </div>
      <div>
        <label for="project-gallery" class="field-label">{{ t('admin.form.fields.gallery') }}</label>
        <textarea id="project-gallery" v-model="form.gallery" name="gallery" rows="2" class="field-input mt-1.5" />
      </div>

      <div>
        <label for="project-demo" class="field-label">{{ t('admin.form.fields.demoUrl') }}</label>
        <input id="project-demo" v-model="form.demoUrl" name="demoUrl" type="url" placeholder="https://" class="field-input mt-1.5">
      </div>
      <div>
        <label for="project-repo" class="field-label">{{ t('admin.form.fields.repoUrl') }}</label>
        <input id="project-repo" v-model="form.repoUrl" name="repoUrl" type="url" placeholder="https://" class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-year" class="field-label">{{ t('admin.form.fields.year') }}</label>
        <input id="project-year" v-model="form.year" name="year" type="number" min="1990" max="2100" class="field-input mt-1.5">
      </div>
      <div>
        <label for="project-sort" class="field-label">{{ t('admin.form.fields.sortOrder') }}</label>
        <input id="project-sort" v-model="form.sortOrder" name="sortOrder" type="number" min="0" max="9999" required class="field-input mt-1.5">
      </div>

      <div>
        <label for="project-status" class="field-label">{{ t('admin.form.fields.status') }}</label>
        <select id="project-status" v-model="form.status" name="status" class="field-input mt-1.5">
          <option value="draft">{{ t('admin.projects.statusDraft') }}</option>
          <option value="published">{{ t('admin.projects.statusPublished') }}</option>
        </select>
      </div>
      <div class="flex items-end pb-2">
        <label class="flex items-center gap-2 text-sm font-medium">
          <input v-model="form.featured" name="featured" type="checkbox" class="size-4 accent-signal">
          {{ t('admin.form.fields.featured') }}
        </label>
      </div>
    </section>

    <div class="flex flex-wrap items-center gap-3">
      <button
        type="submit"
        :disabled="pending"
        class="btn btn-primary"
      >
        {{ pending ? t('admin.form.saving') : t('admin.form.save') }}
      </button>
      <button
        type="button"
        class="btn btn-secondary"
        @click="emit('cancel')"
      >
        {{ t('admin.form.cancel') }}
      </button>
    </div>
  </form>
</template>
