<script setup lang="ts">
import type { Achievement } from '~~/shared/types'

const props = defineProps<{ initial?: Achievement | null }>()

const emit = defineEmits<{
  saved: [achievement: Achievement]
  cancel: []
}>()

const { t } = useI18n()

const form = reactive({
  titleLo: props.initial?.title.lo ?? '',
  titleEn: props.initial?.title.en ?? '',
  roleLo: props.initial?.role.lo ?? '',
  roleEn: props.initial?.role.en ?? '',
  achievementLo: props.initial?.achievement.lo ?? '',
  achievementEn: props.initial?.achievement.en ?? '',
  year: props.initial?.year?.toString() ?? '',
  sortOrder: String(props.initial?.sortOrder ?? 0),
})

const pending = ref(false)
const error = ref('')

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''

  const payload = {
    title: { lo: form.titleLo.trim(), en: form.titleEn.trim() },
    role: { lo: form.roleLo.trim(), en: form.roleEn.trim() },
    achievement: { lo: form.achievementLo.trim(), en: form.achievementEn.trim() },
    year: form.year.trim() ? Number(form.year) : null,
    sortOrder: Number(form.sortOrder || 0),
  }

  try {
    const saved = props.initial
      ? await $fetch<Achievement>(`/api/admin/achievements/${props.initial.id}`, { method: 'PATCH', body: payload })
      : await $fetch<Achievement>('/api/admin/achievements', { method: 'POST', body: payload })
    emit('saved', saved)
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode
    error.value = statusCode === 422 ? t('admin.form.errors.validation') : t('admin.form.errors.generic')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <form class="max-w-3xl space-y-6" @submit.prevent="onSubmit">
    <div
      v-if="error"
      role="alert"
      class="border border-danger bg-danger-soft px-4 py-3 text-sm text-danger"
    >
      {{ error }}
    </div>

    <section class="card grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
      <div>
        <label for="achievement-title-lo" class="field-label">{{ t('admin.form.fields.title') }} ({{ t('admin.form.lo') }})</label>
        <input id="achievement-title-lo" v-model="form.titleLo" name="titleLo" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>
      <div>
        <label for="achievement-title-en" class="field-label">{{ t('admin.form.fields.title') }} ({{ t('admin.form.en') }})</label>
        <input id="achievement-title-en" v-model="form.titleEn" name="titleEn" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>

      <div>
        <label for="achievement-role-lo" class="field-label">{{ t('admin.form.fields.role') }} ({{ t('admin.form.lo') }})</label>
        <input id="achievement-role-lo" v-model="form.roleLo" name="roleLo" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>
      <div>
        <label for="achievement-role-en" class="field-label">{{ t('admin.form.fields.role') }} ({{ t('admin.form.en') }})</label>
        <input id="achievement-role-en" v-model="form.roleEn" name="roleEn" type="text" required maxlength="160" class="field-input mt-1.5">
      </div>

      <div>
        <label for="achievement-text-lo" class="field-label">{{ t('admin.form.fields.achievement') }} ({{ t('admin.form.lo') }})</label>
        <textarea id="achievement-text-lo" v-model="form.achievementLo" name="achievementLo" rows="3" required maxlength="160" class="field-input mt-1.5" />
      </div>
      <div>
        <label for="achievement-text-en" class="field-label">{{ t('admin.form.fields.achievement') }} ({{ t('admin.form.en') }})</label>
        <textarea id="achievement-text-en" v-model="form.achievementEn" name="achievementEn" rows="3" required maxlength="160" class="field-input mt-1.5" />
      </div>

      <div>
        <label for="achievement-year" class="field-label">{{ t('admin.form.fields.year') }}</label>
        <input id="achievement-year" v-model="form.year" name="year" type="number" min="1990" max="2100" class="field-input mt-1.5">
      </div>
      <div>
        <label for="achievement-sort" class="field-label">{{ t('admin.form.fields.sortOrder') }}</label>
        <input id="achievement-sort" v-model="form.sortOrder" name="sortOrder" type="number" min="0" max="9999" required class="field-input mt-1.5">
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
