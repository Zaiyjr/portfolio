<script setup lang="ts">
import competitionCodingImg from '~/assets/images/exp-competition-coding.jpg'
import worldskillsStageImg from '~/assets/images/exp-worldskills-laos.jpg'

const { t } = useI18n()

interface TimelineEntry {
  key: 'education' | 'devtour' | 'worldskills'
  image?: string
  imagePosition?: string
}

const entries: TimelineEntry[] = [
  {
    key: 'worldskills',
    image: worldskillsStageImg,
    imagePosition: 'object-center',
  },
  {
    key: 'devtour',
    image: competitionCodingImg,
    imagePosition: 'object-top',
  },
  {
    key: 'education',
  },
]
</script>

<template>
  <section id="experience" class="scroll-mt-[7rem] sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        :label="t('home.timeline.label')"
        :title="t('home.timeline.title')"
        :lead="t('home.timeline.lead')"
      />

      <ol class="relative mt-14 space-y-8 pl-6 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-white/12 sm:pl-10">
        <li
          v-for="entry in entries"
          :key="entry.key"
          class="relative"
        >
          <span
            class="absolute -left-[22px] top-7 size-3 rounded-full bg-signal shadow-[0_0_14px_rgba(212,255,63,0.55)] sm:-left-[38px]"
            aria-hidden="true"
          />

          <article
            class="grid gap-6 overflow-hidden rounded-2xl bg-surface p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-surface-muted sm:p-8"
            :class="entry.image ? 'lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center' : ''"
          >
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="rounded-full bg-signal-soft px-3 py-1 font-mono text-xs font-semibold text-signal">
                  {{ t(`home.timeline.items.${entry.key}.period`) }}
                </span>
                <span class="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-ink-muted">
                  {{ t(`home.timeline.items.${entry.key}.tag`) }}
                </span>
              </div>

              <h3 class="mt-4 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {{ t(`home.timeline.items.${entry.key}.title`) }}
              </h3>

              <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {{ t(`home.timeline.items.${entry.key}.description`) }}
              </p>
            </div>

            <div
              v-if="entry.image"
              class="overflow-hidden rounded-xl bg-surface-muted"
            >
              <img
                :src="entry.image"
                :alt="t(`home.timeline.items.${entry.key}.title`)"
                width="800"
                height="500"
                loading="lazy"
                class="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                :class="entry.imagePosition"
              >
            </div>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>
