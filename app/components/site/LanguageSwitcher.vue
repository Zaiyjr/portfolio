<script setup lang="ts">
const { t, locales, locale, setLocale } = useI18n()

const items = computed(() =>
  locales.value.map((item) => {
    const code = typeof item === 'string' ? item : item.code
    const label = typeof item === 'string' ? item : (item.name ?? item.code)
    return {
      code,
      label,
      short: code.toUpperCase(),
      active: code === locale.value,
    }
  }),
)
</script>

<template>
  <nav :aria-label="t('language.label')">
    <ul class="flex items-center">
      <li v-for="(item, index) in items" :key="item.code" class="flex items-center">
        <span v-if="index > 0" class="px-1 font-mono text-xs text-ink-subtle" aria-hidden="true">/</span>
        <button
          type="button"
          :lang="item.code"
          :aria-label="item.label"
          :aria-pressed="item.active"
          class="inline-flex min-h-11 cursor-pointer items-center px-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors"
          :class="item.active ? 'text-signal' : 'text-ink-muted hover:text-ink'"
          @click="setLocale(item.code)"
        >
          {{ item.short }}
        </button>
      </li>
    </ul>
  </nav>
</template>
