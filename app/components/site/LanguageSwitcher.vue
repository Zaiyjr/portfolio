<script setup lang="ts">
const { t, locales, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const links = computed(() =>
  locales.value.map((item) => {
    const code = typeof item === 'string' ? item : item.code
    const label = typeof item === 'string' ? item : (item.name ?? item.code)
    return {
      code,
      label,
      short: code.toUpperCase(),
      to: switchLocalePath(code),
      active: code === locale.value,
    }
  }),
)
</script>

<template>
  <nav :aria-label="t('language.label')">
    <ul class="flex items-center">
      <li v-for="(link, index) in links" :key="link.code" class="flex items-center">
        <span v-if="index > 0" class="px-1 font-mono text-[10px] text-ink-subtle" aria-hidden="true">/</span>
        <NuxtLink
          :to="link.to"
          :lang="link.code"
          :aria-label="link.label"
          :aria-current="link.active ? 'true' : undefined"
          class="inline-flex min-h-11 items-center px-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors"
          :class="link.active ? 'text-signal' : 'text-ink-muted hover:text-ink'"
        >
          {{ link.short }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
