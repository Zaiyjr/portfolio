<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data: profile } = await usePublicProfile()
const config = useRuntimeConfig()
const whatsappNumber = computed(() => config.public.whatsappNumber.replace(/[^\d]/g, ''))
const whatsappHref = computed(() => (whatsappNumber.value ? `https://wa.me/${whatsappNumber.value}` : ''))
const githubHref = computed(() => profile.value?.githubUrl || config.public.githubUrl)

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
  <div>
    <header>
      <div class="wrap py-14 sm:py-20">
        <p class="eyebrow text-signal">
          {{ t('nav.contact') }}
        </p>
        <h1 class="display mt-5">{{ t('contact.title') }}</h1>
        <p class="lead mt-6 max-w-2xl text-ink-muted">{{ t('contact.lead') }}</p>
      </div>
    </header>

    <div class="wrap grid gap-12 py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-16">
      <form class="space-y-6" novalidate @submit.prevent="onSubmit">
        <div
          v-if="banner"
          role="status"
          aria-live="polite"
          class="border px-4 py-3 text-sm"
          :class="banner.tone === 'success' ? 'border-success bg-success-soft text-success' : 'border-danger bg-danger-soft text-danger'"
        >
          {{ banner.text }}
        </div>

        <div class="grid gap-6 sm:grid-cols-2">
          <UiInput
            id="contact-name"
            v-model="form.name"
            :label="t('contact.form.name')"
            :error="fieldErrors.name"
            autocomplete="name"
            required
            :minlength="2"
            :maxlength="80"
          />
          <UiInput
            id="contact-email"
            v-model="form.email"
            :label="t('contact.form.email')"
            type="email"
            :error="fieldErrors.email"
            autocomplete="email"
            required
            :maxlength="200"
          />
        </div>

        <UiInput
          id="contact-subject"
          v-model="form.subject"
          :label="t('contact.form.subject')"
          :error="fieldErrors.subject"
          required
          :minlength="2"
          :maxlength="120"
        />

        <UiTextarea
          id="contact-message"
          v-model="form.message"
          :label="t('contact.form.message')"
          :hint="t('contact.form.messageHint')"
          :error="fieldErrors.message"
          :rows="6"
          required
          :minlength="10"
          :maxlength="2000"
        />

        <div class="hidden" aria-hidden="true">
          <label for="contact-website">Website</label>
          <input id="contact-website" v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>

        <UiButton type="submit" :disabled="pending">
          {{ pending ? t('contact.form.sending') : t('contact.form.submit') }}
          <span v-if="!pending" class="arrow" aria-hidden="true">&rarr;</span>
        </UiButton>
      </form>

      <aside class="border-t border-rule pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <h2 class="eyebrow">{{ t('contact.direct.title') }}</h2>
        <p class="mt-4 text-sm leading-relaxed text-ink-muted">
          {{ t('contact.direct.lead') }}
        </p>

        <ul class="mt-6 space-y-4 text-sm">
          <li v-if="profile?.email">
            <span class="eyebrow block">{{ t('contact.direct.email') }}</span>
            <a :href="`mailto:${profile.email}`" class="link mt-1 inline-flex min-h-11 items-center">
              {{ profile.email }}
            </a>
          </li>
          <li v-if="whatsappHref">
            <span class="eyebrow block">WhatsApp</span>
            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="link mt-1 inline-flex min-h-11 items-center gap-2"
            >
              <Icon name="logos:whatsapp-icon" size="18" aria-hidden="true" />
              <span>+{{ whatsappNumber }}</span>
            </a>
          </li>
          <li v-if="githubHref">
            <a
              :href="githubHref"
              target="_blank"
              rel="noopener noreferrer"
              class="link-draw inline-flex min-h-11 items-center gap-2"
            >
              <Icon name="simple-icons:github" size="16" aria-hidden="true" />
              <span>GitHub</span>
              <span class="text-ink-subtle" aria-hidden="true">&nearr;</span>
            </a>
          </li>
          <li v-if="profile?.linkedinUrl">
            <a
              :href="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="link-draw inline-flex min-h-11 items-center"
            >
              LinkedIn <span class="ml-1 text-ink-subtle" aria-hidden="true">&nearr;</span>
            </a>
          </li>
          <li v-if="!profile?.email && !profile?.githubUrl && !profile?.linkedinUrl">
            <NuxtLink :to="localePath('/')" class="link inline-flex min-h-11 items-center">
              {{ t('nav.home') }}
            </NuxtLink>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>
