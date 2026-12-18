<script setup lang="ts">
const { t } = useI18n()
const { data: profile } = await usePublicProfile()
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-page text-ink">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper-50"
    >
      {{ t('a11y.skipToContent') }}
    </a>
    <SiteHeader :profile="profile" />
    <main id="main" tabindex="-1" class="flex-1 outline-none">
      <slot />
    </main>
    <SiteFooter :profile="profile" />
  </div>
</template>
