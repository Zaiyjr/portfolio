<script setup lang="ts">
import type { AchievementDto } from '~~/shared/types/dto'

defineProps<{ achievements: AchievementDto[] }>()

const { t } = useI18n()

function pad(index: number) {
  return String(index + 1).padStart(2, '0')
}
</script>

<template>
  <section v-if="achievements.length > 0" id="achievements" class="scroll-mt-[7rem] border-b border-rule bg-surface sm:scroll-mt-20">
    <div class="wrap py-16 sm:py-24">
      <UiSectionHeading
        index="02"
        :label="t('home.achievements.label')"
        :title="t('home.achievements.title')"
      />

      <ol class="mt-12 border-t border-rule">
        <li
          v-for="(item, index) in achievements"
          :key="item.id"
          class="grid gap-4 border-b border-rule py-7 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
        >
          <span class="font-display text-3xl leading-none text-signal">
            {{ item.year ?? '—' }}
          </span>
          <div>
            <h3 class="title text-2xl">{{ item.title }}</h3>
            <p class="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              {{ item.role }}
            </p>
            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {{ item.achievement }}
            </p>
          </div>
          <span class="font-mono text-[10px] text-ink-subtle" aria-hidden="true">{{ pad(index) }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
