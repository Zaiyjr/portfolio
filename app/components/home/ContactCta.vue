<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="band-signal">
    <div class="wrap py-16 sm:py-24">
      <p class="eyebrow text-paper-50">03 &mdash; {{ t('home.contact.label') }}</p>
      <div class="mt-6 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <h2 class="headline max-w-3xl">{{ t('home.contact.title') }}</h2>
          <p class="lead mt-5 max-w-xl text-paper-50">
            {{ t('home.contact.lead') }}
          </p>
        </div>
        <div class="flex flex-col items-start gap-4 md:items-end">
          <UiButton :to="localePath('/contact')" variant="inverse">
            {{ t('home.contact.cta') }}
            <span class="arrow" aria-hidden="true">&rarr;</span>
          </UiButton>
          <a
            v-if="profile?.email"
            :href="`mailto:${profile.email}`"
            class="link inline-flex min-h-11 items-center text-sm text-paper-50"
          >
            {{ profile.email }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
