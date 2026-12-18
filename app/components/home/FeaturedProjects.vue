<script setup lang="ts">
import type { ProjectSummaryDto } from '~~/shared/types/dto'

defineProps<{ projects: ProjectSummaryDto[] }>()

const { t } = useI18n()
const localePath = useLocalePath()

function pad(index: number) {
  return String(index + 1).padStart(2, '0')
}
</script>

<template>
  <section id="work" class="flex min-h-[calc(100svh-4rem)] scroll-mt-[7rem] flex-col border-b border-rule sm:scroll-mt-20">
    <div class="wrap flex-1 py-16 sm:py-24">
      <UiSectionHeading
        index="01"
        :label="t('home.work.label')"
        :title="t('home.work.title')"
        :lead="t('home.work.lead')"
      />

      <p v-if="projects.length === 0" class="mt-12 border-t border-rule pt-8 text-ink-muted">
        {{ t('home.work.empty') }}
      </p>

      <ol v-else class="mt-12 border-t border-rule">
        <li v-for="(project, index) in projects" :key="project.id" class="border-b border-rule">
          <NuxtLink
            :to="localePath(`/work/${project.slug}`)"
            class="group grid gap-4 py-7 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:py-8"
          >
            <span class="font-mono text-[10px] text-ink-subtle">{{ pad(index) }}</span>

            <div>
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 class="text-2xl font-semibold tracking-tight transition-colors group-hover:text-signal sm:text-3xl">
                  {{ project.title }}
                </h3>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {{ project.category }}<template v-if="project.year"> &middot; {{ project.year }}</template>
                </span>
              </div>
              <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {{ project.summary }}
              </p>
              <ul v-if="project.tech.length" class="mt-4 flex flex-wrap gap-2" :aria-label="t('home.work.techLabel')">
                <li v-for="item in project.tech" :key="item">
                  <UiBadge>{{ item }}</UiBadge>
                </li>
              </ul>
            </div>

            <div class="flex items-center justify-between gap-6 sm:justify-end">
              <img
                v-if="project.coverImage"
                :src="project.coverImage"
                alt=""
                width="192"
                height="128"
                loading="lazy"
                class="hidden h-16 w-24 border border-rule object-cover sm:block"
              >
              <span class="arrow text-xl text-ink-subtle group-hover:text-signal" aria-hidden="true">&rarr;</span>
            </div>
          </NuxtLink>
        </li>
      </ol>
    </div>
  </section>
</template>
