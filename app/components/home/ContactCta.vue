<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="border-t border-neutral-200">
    <div class="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
      <p class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('home.contact.label') }}
      </p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {{ t('home.contact.title') }}
      </h2>
      <p class="mt-4 max-w-xl leading-relaxed text-neutral-600">
        {{ t('home.contact.lead') }}
      </p>
      <div class="mt-8 flex flex-wrap items-center gap-4">
        <NuxtLink
          :to="localePath('/contact')"
          class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        >
          {{ t('home.contact.cta') }}
        </NuxtLink>
        <a
          v-if="profile?.email"
          :href="`mailto:${profile.email}`"
          class="rounded-sm text-sm font-medium underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
        >
          {{ profile.email }}
        </a>
      </div>
    </div>
  </section>
</template>
