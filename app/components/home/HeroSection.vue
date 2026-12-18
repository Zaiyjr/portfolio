<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const indexItems = computed(() => [
  { index: '01', label: t('nav.work'), to: `${localePath('/')}#work` },
  { index: '02', label: t('home.achievements.label'), to: `${localePath('/')}#achievements` },
  { index: '03', label: t('nav.contact'), to: localePath('/contact') },
])
</script>

<template>
  <section class="flex min-h-[calc(100svh-6.8rem)] flex-col border-b border-rule sm:min-h-[calc(100svh-4rem)]">
    <div class="wrap grid flex-1 gap-12 py-12 md:grid-cols-12 md:items-center md:gap-8 md:py-16">
      <div class="md:col-span-8">
        <p class="eyebrow enter flex items-center gap-3">
          <span class="h-px w-10 bg-signal" aria-hidden="true" />
          {{ t('home.eyebrow') }}
        </p>
        <h1 class="display enter enter-1 mt-6">
          {{ profile?.name || t('home.title') }}
        </h1>
        <p class="lead enter enter-2 mt-6 max-w-2xl text-ink-muted">
          {{ profile?.headline || t('site.role') }}
        </p>
        <p class="enter enter-3 mt-5 max-w-xl text-ink-muted">
          {{ profile?.bio || t('home.lead') }}
        </p>
        <div class="enter enter-3 mt-10 flex flex-wrap gap-3">
          <UiButton :to="`${localePath('/')}#work`">
            {{ t('home.cta.work') }}
            <span class="arrow" aria-hidden="true">&rarr;</span>
          </UiButton>
          <UiButton :to="localePath('/contact')" variant="secondary">
            {{ t('home.cta.contact') }}
          </UiButton>
        </div>
      </div>

      <aside class="enter enter-3 md:col-span-4 md:border-l md:border-rule md:pl-8">
        <p class="eyebrow">{{ t('home.index.label') }}</p>
        <ol class="mt-4 border-y border-rule">
          <li v-for="item in indexItems" :key="item.index" class="border-b border-rule last:border-b-0">
            <NuxtLink
              :to="item.to"
              class="group flex min-h-14 items-center gap-4 py-3 transition-colors hover:text-signal"
            >
              <span class="font-mono text-[10px] text-ink-subtle">{{ item.index }}</span>
              <span class="flex-1 text-sm font-medium">{{ item.label }}</span>
              <span class="arrow text-ink-subtle" aria-hidden="true">&searr;</span>
            </NuxtLink>
          </li>
        </ol>
        <p class="mt-4 text-xs leading-relaxed text-ink-subtle">
          {{ t('home.index.note') }}
        </p>
      </aside>
    </div>

    <div class="wrap flex flex-wrap items-center justify-between gap-2 border-t border-rule py-4">
      <p class="eyebrow">{{ t('home.scroll') }}</p>
      <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
        {{ year }} &middot; {{ t('site.role') }}
      </p>
    </div>
  </section>
</template>
