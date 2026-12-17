<script setup lang="ts">
import type { SiteProfile } from '~~/shared/types'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const requestFetch = useRequestFetch()

const { data: profile, error: loadError } = await useAsyncData('admin-profile', () =>
  requestFetch<SiteProfile>('/api/admin/profile'),
)

if (loadError.value || !profile.value) {
  throw createError({ statusCode: 404, statusMessage: 'Profile not found', fatal: true })
}

const form = reactive({
  name: profile.value.name,
  email: profile.value.email,
  headlineLo: profile.value.headline.lo,
  headlineEn: profile.value.headline.en,
  bioLo: profile.value.bio.lo,
  bioEn: profile.value.bio.en,
  githubUrl: profile.value.githubUrl ?? '',
  linkedinUrl: profile.value.linkedinUrl ?? '',
  avatarUrl: profile.value.avatarUrl ?? '',
})

const pending = ref(false)
const error = ref('')
const savedAt = ref(profile.value.updatedAt)

const inputClass =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 placeholder:text-neutral-500 focus:border-neutral-950 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950'

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''
  try {
    const updated = await $fetch<SiteProfile>('/api/admin/profile', {
      method: 'PUT',
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        headline: { lo: form.headlineLo.trim(), en: form.headlineEn.trim() },
        bio: { lo: form.bioLo.trim(), en: form.bioEn.trim() },
        githubUrl: form.githubUrl.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
        avatarUrl: form.avatarUrl.trim(),
      },
    })
    savedAt.value = updated.updatedAt
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode
    error.value = statusCode === 422 ? t('admin.form.errors.validation') : t('admin.form.errors.generic')
  } finally {
    pending.value = false
  }
}

function formatDate(value: string) {
  return new Date(value).toLocaleString(locale.value === 'en' ? 'en-US' : 'lo-LA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

useSeoMeta({ title: () => t('admin.profile.title') })
</script>

<template>
  <div>
    <header class="max-w-2xl">
      <h1 class="text-3xl font-semibold tracking-tight">{{ t('admin.profile.title') }}</h1>
      <p class="mt-2 text-neutral-600">{{ t('admin.profile.lead') }}</p>
    </header>

    <form class="mt-8 max-w-3xl space-y-8" @submit.prevent="onSubmit">
      <div
        v-if="error"
        role="alert"
        class="rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900"
      >
        {{ error }}
      </div>
      <p v-if="savedAt" role="status" class="text-sm text-neutral-600">
        {{ t('admin.profile.lastUpdated', { date: formatDate(savedAt) }) }}
      </p>

      <section class="grid gap-5 rounded-lg border border-neutral-200 bg-white p-6 sm:grid-cols-2">
        <div>
          <label for="profile-name" class="block text-sm font-medium">{{ t('admin.form.fields.name') }}</label>
          <input id="profile-name" v-model="form.name" name="name" type="text" required maxlength="120" :class="inputClass">
        </div>
        <div>
          <label for="profile-email" class="block text-sm font-medium">{{ t('admin.form.fields.email') }}</label>
          <input id="profile-email" v-model="form.email" name="email" type="email" required maxlength="200" :class="inputClass">
        </div>

        <div>
          <label for="profile-headline-lo" class="block text-sm font-medium">{{ t('admin.form.fields.headline') }} ({{ t('admin.form.lo') }})</label>
          <input id="profile-headline-lo" v-model="form.headlineLo" name="headlineLo" type="text" required maxlength="160" :class="inputClass">
        </div>
        <div>
          <label for="profile-headline-en" class="block text-sm font-medium">{{ t('admin.form.fields.headline') }} ({{ t('admin.form.en') }})</label>
          <input id="profile-headline-en" v-model="form.headlineEn" name="headlineEn" type="text" required maxlength="160" :class="inputClass">
        </div>

        <div>
          <label for="profile-bio-lo" class="block text-sm font-medium">{{ t('admin.form.fields.bio') }} ({{ t('admin.form.lo') }})</label>
          <textarea id="profile-bio-lo" v-model="form.bioLo" name="bioLo" rows="5" required maxlength="5000" :class="inputClass" />
        </div>
        <div>
          <label for="profile-bio-en" class="block text-sm font-medium">{{ t('admin.form.fields.bio') }} ({{ t('admin.form.en') }})</label>
          <textarea id="profile-bio-en" v-model="form.bioEn" name="bioEn" rows="5" required maxlength="5000" :class="inputClass" />
        </div>
      </section>

      <section class="grid gap-5 rounded-lg border border-neutral-200 bg-white p-6 sm:grid-cols-2">
        <div>
          <label for="profile-github" class="block text-sm font-medium">{{ t('admin.form.fields.githubUrl') }}</label>
          <input id="profile-github" v-model="form.githubUrl" name="githubUrl" type="url" placeholder="https://" :class="inputClass">
        </div>
        <div>
          <label for="profile-linkedin" class="block text-sm font-medium">{{ t('admin.form.fields.linkedinUrl') }}</label>
          <input id="profile-linkedin" v-model="form.linkedinUrl" name="linkedinUrl" type="url" placeholder="https://" :class="inputClass">
        </div>
        <div class="sm:col-span-2">
          <label for="profile-avatar" class="block text-sm font-medium">{{ t('admin.form.fields.avatarUrl') }}</label>
          <input id="profile-avatar" v-model="form.avatarUrl" name="avatarUrl" type="text" placeholder="/images/avatar.webp" :class="inputClass">
        </div>
      </section>

      <button
        type="submit"
        :disabled="pending"
        class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ pending ? t('admin.form.saving') : t('admin.form.save') }}
      </button>
    </form>
  </div>
</template>
