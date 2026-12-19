<script setup lang="ts">
import competitionCodingImg from '~/assets/images/exp-competition-coding.jpg'
import worldskillsStageImg from '~/assets/images/exp-worldskills-laos.jpg'

const { t } = useI18n()

interface TimelineImage {
  src: string
  position: string
}

interface TimelineEntry {
  key: 'worldskills' | 'education'
  images?: TimelineImage[]
}

const entries: TimelineEntry[] = [
  {
    key: 'worldskills',
    images: [
      { src: worldskillsStageImg, position: 'object-center' },
      { src: competitionCodingImg, position: 'object-top' },
    ],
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

      <ol
        class="relative mt-16 space-y-10 pl-8 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-white/12 md:space-y-12 md:pl-0 md:before:left-1/2 md:before:-translate-x-1/2"
      >
        <li
          v-for="(entry, index) in entries"
          :key="entry.key"
          class="relative md:flex md:items-start"
          :class="index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'"
        >
          <span
            class="absolute -left-[30px] top-7 z-10 size-3.5 rounded-full bg-signal shadow-[0_0_16px_rgba(212,255,63,0.6)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div
            class="w-full md:w-1/2"
            :class="index % 2 === 0 ? 'md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14'"
          >
            <article class="overflow-hidden rounded-2xl bg-surface p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-surface-muted sm:p-8">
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

              <p class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {{ t(`home.timeline.items.${entry.key}.description`) }}
              </p>

              <div
                v-if="entry.images?.length"
                class="mt-6 grid grid-cols-2 gap-3"
              >
                <div
                  v-for="(img, imgIdx) in entry.images"
                  :key="img.src"
                  class="overflow-hidden rounded-xl bg-surface-muted"
                >
                  <img
                    :src="img.src"
                    :alt="`${t(`home.timeline.items.${entry.key}.title`)} — ${imgIdx + 1}`"
                    width="640"
                    height="420"
                    loading="lazy"
                    class="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    :class="img.position"
                  >
                </div>
              </div>
            </article>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
