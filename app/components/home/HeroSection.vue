<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <section class="relative flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden">
    <div class="wrap relative z-10 grid flex-1 items-center gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
      <div class="lg:col-span-6">
        <p class="eyebrow enter text-signal">
          {{ t('home.eyebrow') }}
        </p>

        <h1 class="display enter enter-1 mt-5 text-ink">
          {{ profile?.name || t('home.title') }}
        </h1>

        <p class="lead enter enter-2 mt-6 max-w-2xl text-ink/90">
          {{ profile?.headline || t('site.role') }}
        </p>

        <p class="enter enter-3 mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
          {{ profile?.bio || t('home.lead') }}
        </p>

        <div class="enter enter-3 mt-10 flex flex-wrap items-center gap-3.5">
          <UiButton :to="`${localePath('/')}#work`">
            {{ t('home.cta.work') }}
            <span class="arrow" aria-hidden="true">&rarr;</span>
          </UiButton>
          <UiButton :to="localePath('/contact')" variant="secondary">
            {{ t('home.cta.contact') }}
          </UiButton>
        </div>
      </div>

      <div class="enter enter-2 relative lg:col-span-6">
        <HomeBrandStage />
      </div>
    </div>

    <div class="wrap relative z-10 flex flex-wrap items-center justify-between gap-2 py-5">
      <a
        :href="`${localePath('/')}#work`"
        class="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-signal"
      >
        <span>{{ t('home.scroll') }}</span>
        <span class="transition-transform group-hover:translate-y-0.5" aria-hidden="true">&darr;</span>
      </a>
      <p class="font-mono text-xs uppercase tracking-[0.1em] text-ink-subtle">
        {{ year }} &middot; {{ t('site.role') }}
      </p>
    </div>
  </section>
</template>
