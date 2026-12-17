<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('home.title'),
  description: () => t('home.lead'),
})
</script>

<template>
  <main class="mx-auto max-w-2xl px-6 py-24">
    <div class="flex justify-end">
      <SiteLanguageSwitcher />
    </div>
    <h1 class="mt-10 text-4xl font-semibold tracking-tight">
      {{ t('home.title') }}
    </h1>
    <p class="mt-3 text-base opacity-70">
      {{ t('home.lead') }}
    </p>
  </main>
</template>
