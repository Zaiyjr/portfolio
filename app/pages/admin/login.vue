<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { t } = useI18n()
const localePath = useLocalePath()

const form = reactive({ email: '', password: '' })
const pending = ref(false)
const error = ref('')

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
  <div class="card border-t-2 border-t-ink p-6 sm:p-8">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="eyebrow flex items-center gap-2">
          <span class="size-1.5 bg-signal" aria-hidden="true" />
          {{ t('admin.brand') }}
        </p>
        <h1 class="title mt-3">{{ t('admin.login.title') }}</h1>
      </div>
      <SiteLanguageSwitcher />
    </div>
    <p class="mt-3 text-sm leading-relaxed text-ink-muted">
      {{ t('admin.login.lead') }}
    </p>

    <form class="mt-6 space-y-5" @submit.prevent="onSubmit">
      <div
        v-if="error"
        role="alert"
        class="border border-danger bg-danger-soft px-4 py-3 text-sm text-danger"
      >
        {{ error }}
      </div>

      <UiInput
        id="login-email"
        v-model="form.email"
        :label="t('admin.login.email')"
        type="email"
        autocomplete="username"
        required
      />

      <UiInput
        id="login-password"
        v-model="form.password"
        :label="t('admin.login.password')"
        type="password"
        autocomplete="current-password"
        required
      />

      <UiButton type="submit" :disabled="pending" class="w-full">
        {{ pending ? t('admin.login.submitting') : t('admin.login.submit') }}
      </UiButton>
    </form>

    <NuxtLink
      :to="localePath('/')"
      class="link-draw mt-6 inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted hover:text-ink"
    >
      <span aria-hidden="true">&larr;</span>
      {{ t('admin.nav.viewSite') }}
    </NuxtLink>
  </div>
</template>
