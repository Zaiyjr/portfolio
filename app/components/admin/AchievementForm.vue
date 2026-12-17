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

const inputClass =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 placeholder:text-neutral-500 focus:border-neutral-950 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950'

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
      class="rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900"
    >
      {{ error }}
    </div>

    <section class="grid gap-5 rounded-lg border border-neutral-200 bg-white p-6 sm:grid-cols-2">
      <div>
        <label for="achievement-title-lo" class="block text-sm font-medium">{{ t('admin.form.fields.title') }} ({{ t('admin.form.lo') }})</label>
        <input id="achievement-title-lo" v-model="form.titleLo" name="titleLo" type="text" required maxlength="160" :class="inputClass">
      </div>
      <div>
        <label for="achievement-title-en" class="block text-sm font-medium">{{ t('admin.form.fields.title') }} ({{ t('admin.form.en') }})</label>
        <input id="achievement-title-en" v-model="form.titleEn" name="titleEn" type="text" required maxlength="160" :class="inputClass">
      </div>

      <div>
        <label for="achievement-role-lo" class="block text-sm font-medium">{{ t('admin.form.fields.role') }} ({{ t('admin.form.lo') }})</label>
        <input id="achievement-role-lo" v-model="form.roleLo" name="roleLo" type="text" required maxlength="160" :class="inputClass">
      </div>
      <div>
        <label for="achievement-role-en" class="block text-sm font-medium">{{ t('admin.form.fields.role') }} ({{ t('admin.form.en') }})</label>
        <input id="achievement-role-en" v-model="form.roleEn" name="roleEn" type="text" required maxlength="160" :class="inputClass">
      </div>

      <div>
        <label for="achievement-text-lo" class="block text-sm font-medium">{{ t('admin.form.fields.achievement') }} ({{ t('admin.form.lo') }})</label>
        <textarea id="achievement-text-lo" v-model="form.achievementLo" name="achievementLo" rows="3" required maxlength="160" :class="inputClass" />
      </div>
      <div>
        <label for="achievement-text-en" class="block text-sm font-medium">{{ t('admin.form.fields.achievement') }} ({{ t('admin.form.en') }})</label>
        <textarea id="achievement-text-en" v-model="form.achievementEn" name="achievementEn" rows="3" required maxlength="160" :class="inputClass" />
      </div>

      <div>
        <label for="achievement-year" class="block text-sm font-medium">{{ t('admin.form.fields.year') }}</label>
        <input id="achievement-year" v-model="form.year" name="year" type="number" min="1990" max="2100" :class="inputClass">
      </div>
      <div>
        <label for="achievement-sort" class="block text-sm font-medium">{{ t('admin.form.fields.sortOrder') }}</label>
        <input id="achievement-sort" v-model="form.sortOrder" name="sortOrder" type="number" min="0" max="9999" required :class="inputClass">
      </div>
    </section>

    <div class="flex flex-wrap items-center gap-3">
      <button
        type="submit"
        :disabled="pending"
        class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ pending ? t('admin.form.saving') : t('admin.form.save') }}
      </button>
      <button
        type="button"
        class="rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        @click="emit('cancel')"
      >
        {{ t('admin.form.cancel') }}
      </button>
    </div>
  </form>
</template>
