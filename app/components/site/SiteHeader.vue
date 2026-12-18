<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const links = computed(() => [
  { to: localePath('/'), label: t('nav.home'), match: localePath('/') },
  { to: `${localePath('/')}#work`, label: t('nav.work'), match: null },
  { to: localePath('/contact'), label: t('nav.contact'), match: localePath('/contact') },
])

function isCurrent(match: string | null) {
  return match !== null && (route.path === match || route.path === `${match}/`)
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-rule bg-page/80 backdrop-blur-xl">
    <div class="wrap flex h-[4.5rem] items-center justify-between gap-4">
      <NuxtLink
        :to="localePath('/')"
        class="group inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
      >
        <span
          class="flex size-8 items-center justify-center rounded-lg border border-signal/35 bg-signal-soft font-display text-sm font-extrabold text-signal transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          {{ (profile?.name || t('site.name')).slice(0, 1).toUpperCase() }}
        </span>
        <span class="font-display text-sm font-bold tracking-tight text-ink">
          {{ profile?.name || t('site.name') }}
        </span>
      </NuxtLink>

      <div class="flex items-center gap-5">
        <nav :aria-label="t('nav.label')" class="hidden sm:block">
          <ul class="flex items-center gap-7">
            <li v-for="link in links" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="group inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-signal"
                :class="isCurrent(link.match) ? 'text-signal' : 'text-ink-muted'"
                :aria-current="isCurrent(link.match) ? 'page' : undefined"
              >
                <span class="link-draw">{{ link.label }}</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <SiteLanguageSwitcher />
      </div>
    </div>

    <div class="border-t border-rule sm:hidden">
      <nav :aria-label="t('nav.label')" class="wrap">
        <ul class="flex items-center gap-6">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="inline-flex min-h-11 items-center text-xs font-medium"
              :class="isCurrent(link.match) ? 'text-signal' : 'text-ink-muted'"
              :aria-current="isCurrent(link.match) ? 'page' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
