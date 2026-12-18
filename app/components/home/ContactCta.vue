<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="py-16 sm:py-24">
    <div class="wrap">
      <div class="band-signal relative overflow-hidden rounded-3xl border border-rule p-8 sm:p-14 lg:p-16">
        <div class="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <div class="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal-soft px-3 py-1">
              <span class="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              <span class="font-mono text-[11px] uppercase tracking-[0.12em] text-signal">
                {{ t('home.contact.label') }}
              </span>
            </div>

            <h2 class="headline mt-6 max-w-3xl text-ink">
              {{ t('home.contact.title') }}
            </h2>

            <p class="lead mt-4 max-w-xl text-ink-muted">
              {{ t('home.contact.lead') }}
            </p>
          </div>

          <div class="flex flex-col items-start gap-4 lg:items-end">
            <UiButton :to="localePath('/contact')" variant="inverse">
              {{ t('home.contact.cta') }}
              <span class="arrow" aria-hidden="true">&rarr;</span>
            </UiButton>
            <a
              v-if="profile?.email"
              :href="`mailto:${profile.email}`"
              class="link inline-flex min-h-11 items-center text-sm text-ink-muted hover:text-signal"
            >
              {{ profile.email }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
