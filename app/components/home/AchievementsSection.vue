<script setup lang="ts">
import type { AchievementDto } from '~~/shared/types/dto'

defineProps<{ achievements: AchievementDto[] }>()

const { t } = useI18n()
</script>

<template>
  <section v-if="achievements.length > 0" id="achievements" class="scroll-mt-[7rem] border-b border-rule sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        index="02"
        :label="t('home.achievements.label')"
        :title="t('home.achievements.title')"
      />

      <ol class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="item in achievements"
          :key="item.id"
          class="group flex flex-col rounded-2xl border border-rule bg-surface p-6 transition-all duration-300 hover:border-signal/35 hover:bg-surface-muted/70 sm:p-7"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full border border-signal/25 bg-signal-soft px-3 py-1 font-mono text-xs font-semibold text-signal">
              {{ item.year ?? '—' }}
            </span>
            <span class="size-2 rounded-full bg-white/15 transition-colors group-hover:bg-signal" aria-hidden="true" />
          </div>

          <h3 class="mt-6 font-display text-xl font-bold tracking-tight text-ink">
            {{ item.title }}
          </h3>

          <p class="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-signal/80">
            {{ item.role }}
          </p>

          <p class="mt-3 text-sm leading-relaxed text-ink-muted">
            {{ item.achievement }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
