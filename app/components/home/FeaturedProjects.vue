<script setup lang="ts">
import type { ProjectSummaryDto } from '~~/shared/types/dto'

defineProps<{ projects: ProjectSummaryDto[] }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="work" class="scroll-mt-8 border-t border-neutral-200">
    <div class="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
      <p class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('home.work.label') }}
      </p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {{ t('home.work.title') }}
      </h2>
      <p class="mt-3 max-w-xl text-neutral-600">
        {{ t('home.work.lead') }}
      </p>

      <p v-if="projects.length === 0" class="mt-10 text-neutral-600">
        {{ t('home.work.empty') }}
      </p>

      <ul v-else class="mt-10 grid gap-6 sm:grid-cols-2">
        <li v-for="project in projects" :key="project.id">
          <article class="group h-full rounded-lg border border-neutral-200 p-6 transition-colors hover:border-neutral-950 focus-within:border-neutral-950">
            <NuxtLink
              :to="localePath(`/work/${project.slug}`)"
              class="flex h-full flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <img
                v-if="project.coverImage"
                :src="project.coverImage"
                alt=""
                width="640"
                height="360"
                loading="lazy"
                class="mb-5 aspect-video w-full rounded-md object-cover"
              >
              <p class="flex flex-wrap items-center gap-x-3 text-xs font-medium uppercase tracking-wider text-neutral-600">
                <span>{{ project.category }}</span>
                <span v-if="project.year" aria-hidden="true">&middot;</span>
                <span v-if="project.year">{{ project.year }}</span>
              </p>
              <h3 class="mt-2 text-xl font-semibold tracking-tight group-hover:underline">
                {{ project.title }}
              </h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                {{ project.summary }}
              </p>
              <ul v-if="project.tech.length" class="mt-5 flex flex-wrap gap-2" :aria-label="t('home.work.techLabel')">
                <li
                  v-for="item in project.tech"
                  :key="item"
                  class="rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs text-neutral-700"
                >
                  {{ item }}
                </li>
              </ul>
              <span class="mt-5 text-sm font-medium">
                {{ t('home.work.view') }} &rarr;
              </span>
            </NuxtLink>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
