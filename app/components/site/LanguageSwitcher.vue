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
      to: switchLocalePath(code),
      active: code === locale.value,
    }
  }),
)
</script>

<template>
  <nav :aria-label="t('language.label')">
    <ul class="flex items-center gap-1 text-sm">
      <li v-for="link in links" :key="link.code">
        <NuxtLink
          :to="link.to"
          :lang="link.code"
          :aria-current="link.active ? 'true' : undefined"
          class="rounded-full px-3 py-1 transition-colors"
          :class="link.active ? 'bg-black/85 text-white' : 'hover:bg-black/5'"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
