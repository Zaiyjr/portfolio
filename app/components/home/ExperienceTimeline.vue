<script setup lang="ts">
import aifBadgeImg from '~/assets/images/exp-aif-badge.jpg'
import aifInternshipImg from '~/assets/images/exp-aif-internship.jpg'
import competitionCodingImg from '~/assets/images/exp-competition-coding.jpg'
import educationNuolImg from '~/assets/images/exp-education-nuol.jpg'
import worldskillsStageImg from '~/assets/images/exp-worldskills-laos.jpg'

type TimelineKey = 'aif' | 'worldskills' | 'devtour' | 'education'

interface TimelineImage {
  src: string
  enhance?: string
}

interface TimelineEntry {
  key: TimelineKey
  images?: TimelineImage[]
}

const entries: TimelineEntry[] = [
  {
    key: 'aif',
    images: [
      { src: aifInternshipImg },
      { src: aifBadgeImg, enhance: 'contrast-[1.35] saturate-[1.2] brightness-[0.92]' },
    ],
  },
  {
    key: 'worldskills',
    images: [
      { src: worldskillsStageImg },
      { src: competitionCodingImg },
    ],
  },
  { key: 'devtour' },
  {
    key: 'education',
    images: [
      { src: educationNuolImg },
    ],
  },
]

const { t } = useI18n()

const items = computed(() =>
  entries.map((entry) => ({
    ...entry,
    period: t(`home.timeline.items.${entry.key}.period`),
    tag: t(`home.timeline.items.${entry.key}.tag`),
    title: t(`home.timeline.items.${entry.key}.title`),
    description: t(`home.timeline.items.${entry.key}.description`),
  })),
)

const activeImage = ref<{ src: string; alt: string; enhance?: string } | null>(null)

function imageAlt(title: string, index: number) {
  return `${title} — ${index + 1}`
}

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
          v-for="(entry, index) in items"
          :key="entry.key"
          class="relative md:flex md:items-start"
          :class="index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'"
        >
          <span
            class="absolute -left-[30px] top-7 z-10 size-3.5 rounded-full bg-signal shadow-[0_0_16px_var(--signal-glow-strong)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div
            class="w-full md:w-1/2"
            :class="index % 2 === 0 ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12'"
          >
            <article class="overflow-hidden rounded-2xl bg-surface p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-surface-muted sm:p-7">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="rounded-full bg-signal-soft px-3 py-1 font-mono text-xs font-semibold text-signal">
                  {{ entry.period }}
                </span>
                <span class="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-ink-muted">
                  {{ entry.tag }}
                </span>
              </div>

              <h3 class="mt-4 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {{ entry.title }}
              </h3>

              <p
                v-if="entry.description"
                class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                {{ entry.description }}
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
                  :aria-label="t('home.timeline.viewImage', { title: imageAlt(entry.title, imgIdx) })"
                  @click="openImage(img.src, imageAlt(entry.title, imgIdx), img.enhance)"
                >
                  <img
                    :src="img.src"
                    :alt="imageAlt(entry.title, imgIdx)"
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
          :aria-label="t('home.timeline.closeImage')"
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
