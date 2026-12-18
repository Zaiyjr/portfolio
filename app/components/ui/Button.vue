<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse'

const props = withDefaults(
  defineProps<{
    to?: string
    href?: string
    variant?: Variant
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    external?: boolean
  }>(),
  {
    to: undefined,
    href: undefined,
    variant: 'primary',
    type: 'button',
    disabled: false,
    external: false,
  },
)

const classes = computed(() => ['btn', `btn-${props.variant}`])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
