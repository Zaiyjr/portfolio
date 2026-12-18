<script setup lang="ts">
defineProps<{
  index: string
  label: string
  title: string
  lead?: string
}>()
</script>

<template>
  <div class="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end">
    <div>
      <p class="eyebrow flex items-center gap-3">
        <span class="text-signal">{{ index }}</span>
        <span class="h-px w-8 bg-rule" aria-hidden="true" />
        <span>{{ label }}</span>
      </p>
      <h2 class="headline mt-5">{{ title }}</h2>
    </div>
    <p v-if="lead" class="lead text-ink-muted md:pb-2">{{ lead }}</p>
  </div>
</template>
