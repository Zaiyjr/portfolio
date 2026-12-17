<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 sm:py-24 md:grid-cols-[1fr_auto] md:items-center">
    <div>
      <p class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('home.eyebrow') }}
      </p>
      <h1 class="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        {{ profile?.name || t('home.title') }}
      </h1>
      <p class="mt-3 text-xl text-neutral-700">
        {{ profile?.headline || t('site.role') }}
      </p>
      <p class="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600">
        {{ profile?.bio || t('home.lead') }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink
          :to="`${localePath('/')}#work`"
          class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        >
          {{ t('home.cta.work') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/contact')"
          class="rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        >
          {{ t('home.cta.contact') }}
        </NuxtLink>
      </div>
    </div>

    <img
      v-if="profile?.avatarUrl"
      :src="profile.avatarUrl"
      :alt="profile.name"
      width="224"
      height="224"
      class="size-40 rounded-full object-cover sm:size-56"
    >
  </section>
</template>
