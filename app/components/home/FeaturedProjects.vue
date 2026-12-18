<script setup lang="ts">
import type { ProjectSummaryDto } from '~~/shared/types/dto'

defineProps<{ projects: ProjectSummaryDto[] }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="work" class="relative scroll-mt-[7rem] sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        :label="t('home.work.label')"
        :title="t('home.work.title')"
        :lead="t('home.work.lead')"
      />

      <p v-if="projects.length === 0" class="mt-12 rounded-2xl bg-surface p-8 text-ink-muted">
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
            class="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:bg-surface-muted hover:shadow-[0_24px_56px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(212,255,63,0.22)]"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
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
                class="relative flex h-full w-full items-end bg-gradient-to-br from-surface-muted via-surface to-page p-6"
              >
                <span class="font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
                  {{ project.category }}
                </span>
              </div>

              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-page/75 via-transparent to-transparent" />

              <div class="absolute left-4 top-4 flex items-center gap-2">
                <span class="rounded-full bg-page/80 px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] text-ink backdrop-blur-md">
                  {{ project.category }}
                </span>
                <span
                  v-if="project.year"
                  class="rounded-full bg-page/70 px-2.5 py-1 font-mono text-xs text-ink-muted backdrop-blur-md"
                >
                  {{ project.year }}
                </span>
              </div>

              <span
                class="absolute bottom-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-page/85 text-ink backdrop-blur-md transition-all duration-300 group-hover:bg-signal group-hover:text-page"
                aria-hidden="true"
              >
                &nearr;
              </span>
            </div>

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
