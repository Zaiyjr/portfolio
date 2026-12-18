<script setup lang="ts">
import type { ProjectSummaryDto } from '~~/shared/types/dto'

defineProps<{ projects: ProjectSummaryDto[] }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="work" class="relative scroll-mt-[7rem] border-b border-rule sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        index="01"
        :label="t('home.work.label')"
        :title="t('home.work.title')"
        :lead="t('home.work.lead')"
      />

      <p v-if="projects.length === 0" class="mt-12 rounded-2xl border border-rule bg-surface p-8 text-ink-muted">
        {{ t('home.work.empty') }}
      </p>

      <ol v-else class="mt-14 grid gap-6 md:grid-cols-2">
        <li
          v-for="(project, index) in projects"
          :key="project.id"
          :class="index === 0 && projects.length % 2 === 1 ? 'md:col-span-2' : ''"
        >
          <NuxtLink
            :to="localePath(`/work/${project.slug}`)"
            class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <!-- Visual preview stage -->
            <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-rule bg-surface-muted">
              <img
                v-if="project.coverImage"
                :src="project.coverImage"
                :alt="project.title"
                width="960"
                height="600"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              >
              <div
                v-else
                class="brand-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface-muted via-page to-surface"
              >
                <div class="size-40 rounded-full bg-signal/15 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                <span class="font-display text-5xl font-extrabold tracking-tighter text-white/10">
                  {{ project.title.slice(0, 2).toUpperCase() }}
                </span>
              </div>

              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-page/80 via-transparent to-transparent" />

              <div class="absolute left-4 top-4 flex items-center gap-2">
                <span class="rounded-full border border-white/15 bg-page/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink backdrop-blur-md">
                  {{ project.category }}
                </span>
                <span
                  v-if="project.year"
                  class="rounded-full border border-white/10 bg-page/65 px-2.5 py-1 font-mono text-[10px] text-ink-muted backdrop-blur-md"
                >
                  {{ project.year }}
                </span>
              </div>

              <span
                class="absolute bottom-4 right-4 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-page/80 text-ink backdrop-blur-md transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-page"
                aria-hidden="true"
              >
                &nearr;
              </span>
            </div>

            <!-- Content -->
            <div class="flex flex-1 flex-col p-6 sm:p-7">
              <h3 class="font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-signal sm:text-3xl">
                {{ project.title }}
              </h3>

              <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {{ project.summary }}
              </p>

              <ul
                v-if="project.tech.length"
                class="mt-auto flex flex-wrap gap-2 pt-6"
                :aria-label="t('home.work.techLabel')"
              >
                <li v-for="item in project.tech" :key="item">
                  <UiBadge>{{ item }}</UiBadge>
                </li>
              </ul>
            </div>
          </NuxtLink>
        </li>
      </ol>
    </div>
  </section>
</template>
