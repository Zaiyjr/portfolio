<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('home.title'),
  description: () => t('home.lead'),
})
</script>

<template>
  <div class="mx-auto max-w-5xl px-6 py-16">
    <h1 class="text-4xl font-semibold tracking-tight">
      {{ t('home.title') }}
    </h1>
    <p class="mt-3 max-w-xl text-lg text-neutral-600">
      {{ t('home.lead') }}
    </p>
  </div>
</template>
