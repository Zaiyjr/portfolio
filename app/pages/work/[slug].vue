<script setup lang="ts">
import type { ProjectDetailDto } from '~~/shared/types/dto'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug))

const { data: project, error } = await useFetch<ProjectDetailDto>(() => `/api/projects/${slug.value}`, {
  query: computed(() => ({ locale: locale.value })),
  key: computed(() => `project-${slug.value}-${locale.value}`),
})

if (error.value || !project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const paragraphs = computed(() =>
  (project.value?.description ?? '')
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean),
)

useSeoMeta({
  title: () => project.value?.title ?? '',
  description: () => project.value?.summary ?? '',
  ogTitle: () => project.value?.title ?? '',
  ogDescription: () => project.value?.summary ?? '',
})
</script>

<template>
  <article v-if="project">
    <header class="border-b border-rule">
      <div class="wrap py-10 sm:py-16">
        <NuxtLink
          :to="`${localePath('/')}#work`"
          class="link-draw inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
        >
          <span aria-hidden="true">&larr;</span>
          {{ t('work.back') }}
        </NuxtLink>

        <p class="eyebrow mt-8 flex flex-wrap items-center gap-3">
          <span class="text-signal">{{ project.category }}</span>
          <template v-if="project.year">
            <span class="text-ink-subtle" aria-hidden="true">/</span>
            <span>{{ project.year }}</span>
          </template>
        </p>

        <h1 class="display mt-5 max-w-5xl">{{ project.title }}</h1>
        <p class="lead mt-6 max-w-2xl text-ink-muted">{{ project.summary }}</p>

        <div v-if="project.demoUrl || project.repoUrl" class="mt-8 flex flex-wrap gap-3">
          <UiButton v-if="project.demoUrl" :href="project.demoUrl" external>
            {{ t('work.demo') }}
            <span aria-hidden="true">&nearr;</span>
          </UiButton>
          <UiButton v-if="project.repoUrl" :href="project.repoUrl" external variant="secondary">
            {{ t('work.repo') }}
            <span aria-hidden="true">&nearr;</span>
          </UiButton>
        </div>
      </div>
    </header>

    <div class="wrap py-12 sm:py-16">
      <img
        v-if="project.coverImage"
        :src="project.coverImage"
        :alt="project.title"
        width="1280"
        height="720"
        class="aspect-video w-full rounded-2xl border border-rule object-cover"
      >

      <div
        class="mt-12 grid gap-10"
        :class="project.tech.length ? 'md:grid-cols-[minmax(0,1fr)_16rem]' : ''"
      >
        <div v-if="paragraphs.length">
          <h2 class="eyebrow">{{ t('work.overview') }}</h2>
          <div class="prose-editorial mt-4 max-w-2xl">
            <p v-for="(paragraph, index) in paragraphs" :key="index">
              {{ paragraph }}
            </p>
          </div>
        </div>

        <aside
          v-if="project.tech.length"
          class="border-t border-rule pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0"
        >
          <h2 class="eyebrow">{{ t('work.tech') }}</h2>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="item in project.tech" :key="item">
              <UiBadge>{{ item }}</UiBadge>
            </li>
          </ul>
        </aside>
      </div>

      <section v-if="project.gallery.length" class="mt-16 border-t border-rule pt-8" :aria-label="t('work.gallery')">
        <h2 class="eyebrow">{{ t('work.gallery') }}</h2>
        <ul class="mt-5 grid gap-4 sm:grid-cols-2">
          <li v-for="(image, index) in project.gallery" :key="image">
            <img
              :src="image"
              :alt="`${project.title} — ${index + 1}`"
              width="640"
              height="400"
              loading="lazy"
              class="aspect-[8/5] w-full border border-rule object-cover"
            >
          </li>
        </ul>
      </section>
    </div>

    <section class="band-ink">
      <div class="wrap grid gap-6 py-14 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <h2 class="headline max-w-2xl">{{ t('work.contact') }}</h2>
        <UiButton :to="localePath('/contact')" variant="inverse">
          {{ t('work.contactCta') }}
          <span class="arrow" aria-hidden="true">&rarr;</span>
        </UiButton>
      </div>
    </section>
  </article>
</template>
