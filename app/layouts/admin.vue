<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const loggingOut = ref(false)

useHead({
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})

const links = computed(() => [
  { to: localePath('/admin'), label: t('admin.nav.dashboard'), index: '01', exact: true },
  { to: localePath('/admin/projects'), label: t('admin.nav.projects'), index: '02', exact: false },
  { to: localePath('/admin/achievements'), label: t('admin.nav.achievements'), index: '03', exact: false },
  { to: localePath('/admin/profile'), label: t('admin.nav.profile'), index: '04', exact: false },
  { to: localePath('/admin/timeline'), label: t('admin.nav.timeline'), index: '05', exact: false },
])

function isActive(to: string, exact: boolean) {
  if (exact) return route.path === to
  return route.path === to || route.path.startsWith(`${to}/`)
}

async function logout() {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    await $fetch('/api/auth/logout', { method: 'POST' })
  } finally {
    await navigateTo(localePath('/admin/login'))
  }
}
</script>

<template>
  <div class="min-h-dvh bg-page text-ink">
    <a
      href="#admin-main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper-50"
    >
      {{ t('a11y.skipToContent') }}
    </a>

    <header class="sticky top-0 z-40 border-b border-rule bg-page">
      <div class="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <NuxtLink
          :to="localePath('/admin')"
          class="inline-flex min-h-11 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <span class="size-2 bg-signal" aria-hidden="true" />
          <span class="font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
            {{ t('admin.brand') }}
          </span>
        </NuxtLink>

        <div class="flex items-center gap-2 sm:gap-4">
          <NuxtLink
            :to="localePath('/')"
            class="link-draw hidden min-h-11 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted hover:text-ink sm:inline-flex"
          >
            {{ t('admin.nav.viewSite') }}
            <span aria-hidden="true">&nearr;</span>
          </NuxtLink>
          <SiteLanguageSwitcher />
          <button
            type="button"
            :disabled="loggingOut"
            class="btn btn-secondary min-h-9 px-3 text-xs"
            @click="logout"
          >
            {{ t('admin.nav.logout') }}
          </button>
        </div>
      </div>

      <div class="border-t border-rule">
        <nav
          :aria-label="t('admin.nav.label')"
          class="mx-auto w-full max-w-6xl overflow-x-auto px-5 sm:px-6"
        >
          <ul class="flex items-center gap-5 sm:gap-7">
            <li v-for="link in links" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-signal"
                :class="isActive(link.to, link.exact) ? 'text-signal' : 'text-ink-muted'"
                :aria-current="isActive(link.to, link.exact) ? 'page' : undefined"
              >
                <span class="text-[9px] text-ink-subtle" aria-hidden="true">{{ link.index }}</span>
                <span :class="isActive(link.to, link.exact) ? 'underline decoration-signal decoration-1 underline-offset-4' : 'link-draw'">
                  {{ link.label }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main
      id="admin-main"
      tabindex="-1"
      class="mx-auto w-full max-w-6xl px-5 py-10 outline-none sm:px-6 sm:py-14"
    >
      <slot />
    </main>
  </div>
</template>
