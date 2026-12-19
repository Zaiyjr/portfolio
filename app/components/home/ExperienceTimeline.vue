<script setup lang="ts">
import aifBadgeImg from '~/assets/images/exp-aif-badge.jpg'
import aifInternshipImg from '~/assets/images/exp-aif-internship.jpg'
import competitionCodingImg from '~/assets/images/exp-competition-coding.jpg'
import educationNuolImg from '~/assets/images/exp-education-nuol.jpg'
import worldskillsStageImg from '~/assets/images/exp-worldskills-laos.jpg'

const { t } = useI18n()

interface TimelineImage {
  src: string
  position: string
  enhance?: string
}

interface TimelineEntry {
  key: 'aif' | 'worldskills' | 'education'
  images?: TimelineImage[]
}

const entries: TimelineEntry[] = [
  {
    key: 'aif',
    images: [
      { src: aifInternshipImg, position: 'object-center' },
      { src: aifBadgeImg, position: 'object-[50%_58%]', enhance: 'contrast-[1.35] saturate-[1.2] brightness-[0.92]' },
    ],
  },
  {
    key: 'worldskills',
    images: [
      { src: worldskillsStageImg, position: 'object-[50%_65%]' },
      { src: competitionCodingImg, position: 'object-[50%_58%]' },
    ],
  },
  {
    key: 'education',
    images: [
      { src: educationNuolImg, position: 'object-[50%_32%]' },
    ],
  },
]

const activeImage = ref<{ src: string; alt: string; enhance?: string } | null>(null)

function openImage(src: string, alt: string, enhance?: string) {
  activeImage.value = { src, alt, enhance }
}

function closeImage() {
  activeImage.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && activeImage.value) {
    closeImage()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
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
            :class="index % 2 === 0 ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12'"
          >
            <article class="overflow-hidden rounded-2xl bg-surface p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-surface-muted sm:p-7">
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

              <p
                v-if="t(`home.timeline.items.${entry.key}.description`)"
                class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                {{ t(`home.timeline.items.${entry.key}.description`) }}
              </p>

              <div
                v-if="entry.images?.length"
                class="mt-6 grid gap-3"
                :class="entry.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'"
              >
                <button
                  v-for="(img, imgIdx) in entry.images"
                  :key="img.src"
                  type="button"
                  class="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  @click="openImage(img.src, `${t(`home.timeline.items.${entry.key}.title`)} — ${imgIdx + 1}`, img.enhance)"
                >
                  <img
                    :src="img.src"
                    :alt="`${t(`home.timeline.items.${entry.key}.title`)} — ${imgIdx + 1}`"
                    width="900"
                    height="675"
                    loading="lazy"
                    class="max-h-72 w-full bg-page/60 object-contain"
                    :class="img.enhance"
                  >
                </button>
              </div>
            </article>
          </div>
        </li>
      </ol>
    </div>

    <Teleport to="body">
      <div
        v-if="activeImage"
        role="dialog"
        aria-modal="true"
        :aria-label="activeImage.alt"
        class="fixed inset-0 z-50 flex items-center justify-center bg-page/90 p-4 backdrop-blur-md sm:p-8"
        @click.self="closeImage"
      >
        <button
          type="button"
          aria-label="Close image"
          class="absolute right-5 top-5 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-surface text-xl text-ink transition-colors hover:bg-signal hover:text-page"
          @click="closeImage"
        >
          &times;
        </button>
        <img
          :src="activeImage.src"
          :alt="activeImage.alt"
          class="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          :class="activeImage.enhance"
        >
      </div>
    </Teleport>
  </section>
</template>
