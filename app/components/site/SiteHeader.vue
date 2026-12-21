<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

const props = defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const monogram = computed(() => {
  const name = (props.profile?.name || t('site.name')).trim()
  return name.charAt(0).toUpperCase() || '·'
})

const links = computed(() => [
  { id: 'home', to: localePath('/'), label: t('nav.home'), match: localePath('/') },
  { id: 'work', to: `${localePath('/')}#work`, label: t('nav.work'), match: null },
  { id: 'contact', to: localePath('/contact'), label: t('nav.contact'), match: localePath('/contact') },
])

function isCurrent(link: { id: string; match: string | null } | null) {
  if (!link) return false
  if (link.id === 'work') {
    return route.hash === '#work' || route.path.includes('/work/')
  }
  if (link.id === 'home') {
    return link.match !== null && (route.path === link.match || route.path === `${link.match}/`) && route.hash !== '#work'
  }
  return link.match !== null && (route.path === link.match || route.path === `${link.match}/`)
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-page/80 backdrop-blur-xl">
    <div class="wrap flex h-[4.5rem] items-center justify-between gap-4">
      <NuxtLink
        :to="localePath('/')"
        class="group inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
      >
        <img
          v-if="profile?.avatarUrl"
          :src="profile.avatarUrl"
          alt=""
          aria-hidden="true"
          width="36"
          height="36"
          class="size-9 rounded-full object-cover ring-1 ring-signal/40 transition-transform duration-200 group-hover:scale-105"
        >
        <span
          v-else
          class="inline-flex size-9 items-center justify-center rounded-full bg-signal-soft font-display text-sm font-bold text-signal ring-1 ring-signal/40 transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          {{ monogram }}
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
                :class="isCurrent(link) ? 'text-signal' : 'text-ink-muted'"
                :aria-current="isCurrent(link) ? 'page' : undefined"
              >
                <span class="link-draw">{{ link.label }}</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <SiteLanguageSwitcher />
      </div>
    </div>

    <div class="sm:hidden">
      <nav :aria-label="t('nav.label')" class="wrap">
        <ul class="flex items-center gap-6">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="inline-flex min-h-11 items-center text-xs font-medium"
              :class="isCurrent(link) ? 'text-signal' : 'text-ink-muted'"
              :aria-current="isCurrent(link) ? 'page' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
