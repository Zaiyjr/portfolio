<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <header class="border-b border-neutral-200">
    <div class="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
      <NuxtLink
        :to="localePath('/')"
        class="rounded-sm text-base font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
      >
        {{ profile?.name || t('site.name') }}
      </NuxtLink>

      <div class="flex items-center gap-5">
        <nav :aria-label="t('nav.label')">
          <ul class="flex items-center gap-4 text-sm">
            <li>
              <NuxtLink
                :to="localePath('/')"
                class="rounded-sm py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                {{ t('nav.home') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="`${localePath('/')}#work`"
                class="rounded-sm py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                {{ t('nav.work') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/contact')"
                class="rounded-sm py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                {{ t('nav.contact') }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <SiteLanguageSwitcher />
      </div>
    </div>
  </header>
</template>
