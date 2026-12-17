<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { t } = useI18n()
const localePath = useLocalePath()

const form = reactive({ email: '', password: '' })
const pending = ref(false)
const error = ref('')

const fieldClass =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-950 placeholder:text-neutral-500 focus:border-neutral-950 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950'

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  error.value = ''

  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: form.email, password: form.password },
    })
    await navigateTo(localePath('/admin'))
  } catch (err) {
    const status = (err as { statusCode?: number }).statusCode
    error.value = status === 401 ? t('admin.login.invalid') : t('admin.login.generic')
  } finally {
    pending.value = false
  }
}

useSeoMeta({
  title: () => t('admin.login.title'),
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div class="rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-neutral-600">
          {{ t('admin.brand') }}
        </p>
        <h1 class="mt-2 text-2xl font-semibold tracking-tight">
          {{ t('admin.login.title') }}
        </h1>
      </div>
      <SiteLanguageSwitcher />
    </div>
    <p class="mt-3 text-sm leading-relaxed text-neutral-600">
      {{ t('admin.login.lead') }}
    </p>

    <form class="mt-6 space-y-4" @submit.prevent="onSubmit">
      <div
        v-if="error"
        role="alert"
        class="rounded-md border border-red-700 bg-red-50 px-3 py-2 text-sm text-red-900"
      >
        {{ error }}
      </div>

      <div>
        <label for="login-email" class="block text-sm font-medium">{{ t('admin.login.email') }}</label>
        <input
          id="login-email"
          v-model="form.email"
          name="email"
          type="email"
          autocomplete="username"
          required
          :class="fieldClass"
        >
      </div>

      <div>
        <label for="login-password" class="block text-sm font-medium">{{ t('admin.login.password') }}</label>
        <input
          id="login-password"
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
          :class="fieldClass"
        >
      </div>

      <button
        type="submit"
        :disabled="pending"
        class="w-full rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ pending ? t('admin.login.submitting') : t('admin.login.submit') }}
      </button>
    </form>
  </div>
</template>
