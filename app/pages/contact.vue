<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data: profile } = await usePublicProfile()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
})

type Status = 'idle' | 'success' | 'invalid' | 'rateLimited' | 'error'
const pending = ref(false)
const status = ref<Status>('idle')
const fieldErrors = ref<Record<string, string>>({})

interface ErrorBody {
  data?: { issues?: Array<{ path?: string }> }
  issues?: Array<{ path?: string }>
}

const banner = computed(() => {
  switch (status.value) {
    case 'success':
      return { tone: 'success' as const, text: t('contact.success') }
    case 'invalid':
      return { tone: 'error' as const, text: fieldErrors.value.website ? t('contact.errors.generic') : t('contact.errors.invalid') }
    case 'rateLimited':
      return { tone: 'error' as const, text: t('contact.errors.rateLimited') }
    case 'error':
      return { tone: 'error' as const, text: t('contact.errors.generic') }
    default:
      return null
  }
})

const fieldClass = (name: string) =>
  [
    'mt-1.5 block w-full rounded-md border bg-white px-3 py-2 text-base text-neutral-950 placeholder:text-neutral-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950',
    fieldErrors.value[name] ? 'border-red-700' : 'border-neutral-300 focus:border-neutral-950',
  ].join(' ')

async function onSubmit() {
  if (pending.value) return
  pending.value = true
  status.value = 'idle'
  fieldErrors.value = {}

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
        locale: locale.value,
        website: form.website,
      },
    })
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    form.website = ''
  } catch (error) {
    const err = error as { statusCode?: number; data?: ErrorBody }
    const issues = err.data?.data?.issues ?? err.data?.issues ?? []
    if (err.statusCode === 422 || issues.length > 0) {
      status.value = 'invalid'
      const errors: Record<string, string> = {}
      for (const issue of issues) {
        if (issue.path) errors[issue.path] = t('contact.errors.field')
      }
      fieldErrors.value = errors
      if (Object.keys(errors).length === 0) status.value = 'error'
    } else if (err.statusCode === 429) {
      status.value = 'rateLimited'
    } else {
      status.value = 'error'
    }
  } finally {
    pending.value = false
  }
}

useSeoMeta({
  title: () => t('contact.title'),
  description: () => t('contact.lead'),
})
</script>

<template>
  <div class="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20">
    <header class="max-w-2xl">
      <h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {{ t('contact.title') }}
      </h1>
      <p class="mt-4 text-lg leading-relaxed text-neutral-600">
        {{ t('contact.lead') }}
      </p>
    </header>

    <div class="mt-12 grid gap-12 md:grid-cols-[1fr_18rem]">
      <form class="space-y-5" novalidate @submit.prevent="onSubmit">
        <div
          v-if="banner"
          role="status"
          aria-live="polite"
          class="rounded-md border px-4 py-3 text-sm"
          :class="banner.tone === 'success' ? 'border-green-700 bg-green-50 text-green-900' : 'border-red-700 bg-red-50 text-red-900'"
        >
          {{ banner.text }}
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="contact-name" class="block text-sm font-medium">
              {{ t('contact.form.name') }}
            </label>
            <input
              id="contact-name"
              v-model="form.name"
              name="name"
              type="text"
              autocomplete="name"
              required
              minlength="2"
              maxlength="80"
              :aria-invalid="fieldErrors.name ? 'true' : undefined"
              :aria-describedby="fieldErrors.name ? 'contact-name-error' : undefined"
              :class="fieldClass('name')"
            >
            <p v-if="fieldErrors.name" id="contact-name-error" class="mt-1.5 text-sm text-red-800">
              {{ fieldErrors.name }}
            </p>
          </div>

          <div>
            <label for="contact-email" class="block text-sm font-medium">
              {{ t('contact.form.email') }}
            </label>
            <input
              id="contact-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              required
              maxlength="200"
              :aria-invalid="fieldErrors.email ? 'true' : undefined"
              :aria-describedby="fieldErrors.email ? 'contact-email-error' : undefined"
              :class="fieldClass('email')"
            >
            <p v-if="fieldErrors.email" id="contact-email-error" class="mt-1.5 text-sm text-red-800">
              {{ fieldErrors.email }}
            </p>
          </div>
        </div>

        <div>
          <label for="contact-subject" class="block text-sm font-medium">
            {{ t('contact.form.subject') }}
          </label>
          <input
            id="contact-subject"
            v-model="form.subject"
            name="subject"
            type="text"
            required
            minlength="2"
            maxlength="120"
            :aria-invalid="fieldErrors.subject ? 'true' : undefined"
            :aria-describedby="fieldErrors.subject ? 'contact-subject-error' : undefined"
            :class="fieldClass('subject')"
          >
          <p v-if="fieldErrors.subject" id="contact-subject-error" class="mt-1.5 text-sm text-red-800">
            {{ fieldErrors.subject }}
          </p>
        </div>

        <div>
          <label for="contact-message" class="block text-sm font-medium">
            {{ t('contact.form.message') }}
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            rows="6"
            required
            minlength="10"
            maxlength="2000"
            aria-describedby="contact-message-hint"
            :aria-invalid="fieldErrors.message ? 'true' : undefined"
            :class="fieldClass('message')"
          />
          <p id="contact-message-hint" class="mt-1.5 text-sm text-neutral-600">
            {{ t('contact.form.messageHint') }}
          </p>
          <p v-if="fieldErrors.message" class="mt-1.5 text-sm text-red-800">
            {{ fieldErrors.message }}
          </p>
        </div>

        <div class="hidden" aria-hidden="true">
          <label for="contact-website">Website</label>
          <input id="contact-website" v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>

        <button
          type="submit"
          :disabled="pending"
          class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ pending ? t('contact.form.sending') : t('contact.form.submit') }}
        </button>
      </form>

      <aside>
        <h2 class="text-sm font-medium uppercase tracking-widest text-neutral-600">
          {{ t('contact.direct.title') }}
        </h2>
        <ul class="mt-4 space-y-3 text-sm">
          <li v-if="profile?.email">
            <span class="block text-neutral-600">{{ t('contact.direct.email') }}</span>
            <a
              :href="`mailto:${profile.email}`"
              class="rounded-sm font-medium underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              {{ profile.email }}
            </a>
          </li>
          <li v-if="profile?.githubUrl">
            <a
              :href="profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-sm font-medium underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              GitHub
            </a>
          </li>
          <li v-if="profile?.linkedinUrl">
            <a
              :href="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-sm font-medium underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              LinkedIn
            </a>
          </li>
          <li v-if="!profile?.email && !profile?.githubUrl && !profile?.linkedinUrl">
            <NuxtLink
              :to="localePath('/')"
              class="rounded-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              {{ t('nav.home') }}
            </NuxtLink>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>
