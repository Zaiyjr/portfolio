<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const loggingOut = ref(false)

useHead({
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})

const links = computed(() => [
  { to: localePath('/admin'), label: t('admin.nav.dashboard'), exact: true },
  { to: localePath('/admin/projects'), label: t('admin.nav.projects'), exact: false },
  { to: localePath('/admin/achievements'), label: t('admin.nav.achievements'), exact: false },
  { to: localePath('/admin/profile'), label: t('admin.nav.profile'), exact: false },
  { to: localePath('/admin/messages'), label: t('admin.nav.messages'), exact: false },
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
  <div class="min-h-dvh bg-neutral-50 text-neutral-950">
    <header class="border-b border-neutral-200 bg-white">
      <div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <NuxtLink
          :to="localePath('/admin')"
          class="rounded-sm text-base font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
        >
          {{ t('admin.brand') }}
        </NuxtLink>

        <nav :aria-label="t('admin.nav.label')">
          <ul class="flex flex-wrap items-center gap-4 text-sm">
            <li v-for="link in links" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="rounded-sm py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                :class="isActive(link.to, link.exact) ? 'font-semibold underline underline-offset-4' : 'text-neutral-700'"
                :aria-current="isActive(link.to, link.exact) ? 'page' : undefined"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="flex items-center gap-4">
          <NuxtLink
            :to="localePath('/')"
            class="rounded-sm text-sm underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            {{ t('admin.nav.viewSite') }}
          </NuxtLink>
          <SiteLanguageSwitcher />
          <button
            type="button"
            :disabled="loggingOut"
            class="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:opacity-60"
            @click="logout"
          >
            {{ t('admin.nav.logout') }}
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto w-full max-w-6xl px-6 py-10">
      <slot />
    </main>
  </div>
</template>
