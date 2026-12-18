<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'default' | 'signal' }>(), { variant: 'default' })
</script>

<template>
  <span class="badge" :class="variant === 'signal' ? 'badge-signal' : undefined">
    <slot />
  </span>
</template>
