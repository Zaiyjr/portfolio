<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const links = computed(() => [
  { to: localePath('/'), label: t('nav.home'), index: '01', match: localePath('/') },
  { to: `${localePath('/')}#work`, label: t('nav.work'), index: '02', match: null },
  { to: localePath('/contact'), label: t('nav.contact'), index: '03', match: localePath('/contact') },
])

function isCurrent(match: string | null) {
  return match !== null && (route.path === match || route.path === `${match}/`)
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-rule bg-page">
    <div class="wrap flex h-16 items-center justify-between gap-4">
      <NuxtLink
        :to="localePath('/')"
        class="group inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
      >
        <span class="size-2 bg-signal" aria-hidden="true" />
        <span class="font-mono text-xs font-medium uppercase tracking-[0.14em]">
          {{ profile?.name || t('site.name') }}
        </span>
        <span class="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle sm:inline">
          / {{ t('site.role') }}
        </span>
      </NuxtLink>

      <div class="flex items-center gap-4">
        <nav :aria-label="t('nav.label')" class="hidden sm:block">
          <ul class="flex items-center gap-6">
            <li v-for="link in links" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="group inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:text-signal"
                :class="isCurrent(link.match) ? 'text-signal' : 'text-ink-muted'"
                :aria-current="isCurrent(link.match) ? 'page' : undefined"
              >
                <span class="text-[9px] text-ink-subtle">{{ link.index }}</span>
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
              class="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]"
              :class="isCurrent(link.match) ? 'text-signal' : 'text-ink-muted'"
              :aria-current="isCurrent(link.match) ? 'page' : undefined"
            >
              <span class="text-[9px] text-ink-subtle">{{ link.index }}</span>
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
