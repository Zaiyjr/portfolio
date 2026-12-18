<script setup lang="ts">
import type { AchievementDto } from '~~/shared/types/dto'

defineProps<{ achievements: AchievementDto[] }>()

const { t } = useI18n()
</script>

<template>
  <section v-if="achievements.length > 0" id="achievements" class="scroll-mt-[7rem] sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        :label="t('home.achievements.label')"
        :title="t('home.achievements.title')"
      />

      <ol class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="item in achievements"
          :key="item.id"
          class="flex flex-col rounded-2xl bg-surface p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-surface-muted sm:p-7"
        >
          <span class="w-fit rounded-full bg-signal-soft px-3 py-1 font-mono text-xs font-semibold text-signal">
            {{ item.year ?? '—' }}
          </span>

          <h3 class="mt-5 font-display text-xl font-bold tracking-tight text-ink">
            {{ item.title }}
          </h3>

          <p class="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-signal/90">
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
