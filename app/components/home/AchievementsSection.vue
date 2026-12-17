<script setup lang="ts">
import type { AchievementDto } from '~~/shared/types/dto'

defineProps<{ achievements: AchievementDto[] }>()

const { t } = useI18n()
</script>

<template>
  <section v-if="achievements.length > 0" id="achievements" class="scroll-mt-8 border-t border-neutral-200 bg-neutral-50">
    <div class="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
      <p class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('home.achievements.label') }}
      </p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {{ t('home.achievements.title') }}
      </h2>

      <ol class="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
        <li
          v-for="item in achievements"
          :key="item.id"
          class="grid gap-2 py-5 sm:grid-cols-[6rem_1fr] sm:gap-6"
        >
          <span class="text-sm font-medium tabular-nums text-neutral-600">
            {{ item.year ?? '—' }}
          </span>
          <div>
            <h3 class="text-lg font-semibold tracking-tight">
              {{ item.title }}
            </h3>
            <p class="mt-1 text-sm text-neutral-600">
              {{ item.role }}
            </p>
            <p class="mt-2 text-sm leading-relaxed">
              {{ item.achievement }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
