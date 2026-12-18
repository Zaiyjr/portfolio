<script setup lang="ts">
defineProps<{
  index?: string
  label: string
  title: string
  lead?: string
}>()
</script>

<template>
  <div class="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end">
    <div>
      <p class="eyebrow inline-flex items-center gap-2.5 text-signal">
        <span class="size-1.5 rounded-full bg-signal" aria-hidden="true" />
        <span>{{ label }}</span>
      </p>
      <h2 class="headline mt-4 text-ink">{{ title }}</h2>
    </div>
    <p v-if="lead" class="lead text-ink-muted md:pb-1">{{ lead }}</p>
  </div>
</template>
