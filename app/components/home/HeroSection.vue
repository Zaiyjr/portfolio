<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <section class="brand-grid-bg relative flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden border-b border-rule">
    <!-- Ambient studio glow -->
    <div
      class="pointer-events-none absolute -right-32 top-1/4 size-[34rem] rounded-full bg-signal/10 blur-[130px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -left-40 bottom-0 size-[28rem] rounded-full bg-sky-400/10 blur-[120px]"
      aria-hidden="true"
    />

    <div class="wrap relative z-10 grid flex-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <div class="lg:col-span-7">
        <div class="enter inline-flex items-center gap-2.5 rounded-full border border-signal/25 bg-signal-soft px-3.5 py-1.5">
          <span class="size-2 rounded-full bg-signal shadow-[0_0_10px_#d4ff3f]" aria-hidden="true" />
          <span class="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal">
            {{ t('home.eyebrow') }}
          </span>
        </div>

        <h1 class="display enter enter-1 mt-7 bg-gradient-to-br from-white via-white to-white/65 bg-clip-text text-transparent">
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

      <div class="enter enter-2 relative lg:col-span-5">
        <div class="glass-panel relative aspect-square w-full max-w-[30rem] overflow-hidden lg:ml-auto">
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,255,63,0.12),transparent_68%)]"
            aria-hidden="true"
          />
          <ClientOnly>
            <HomeBrandStage />
            <template #fallback>
              <div class="flex h-full w-full items-center justify-center">
                <div class="size-40 rounded-full border border-signal/30 bg-signal/5 blur-sm" />
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </div>

    <div class="wrap relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-rule py-4">
      <a
        :href="`${localePath('/')}#work`"
        class="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-signal"
      >
        <span>{{ t('home.scroll') }}</span>
        <span class="transition-transform group-hover:translate-y-0.5" aria-hidden="true">&darr;</span>
      </a>
      <p class="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
        {{ year }} &middot; {{ t('site.role') }}
      </p>
    </div>
  </section>
</template>
