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
  <article v-if="project" class="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
    <NuxtLink
      :to="`${localePath('/')}#work`"
      class="inline-flex rounded-sm text-sm font-medium underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
    >
      &larr; {{ t('work.back') }}
    </NuxtLink>

    <header class="mt-8">
      <p class="flex flex-wrap items-center gap-x-3 text-xs font-medium uppercase tracking-wider text-neutral-600">
        <span>{{ project.category }}</span>
        <span v-if="project.year" aria-hidden="true">&middot;</span>
        <span v-if="project.year">{{ project.year }}</span>
      </p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {{ project.title }}
      </h1>
      <p class="mt-4 text-lg leading-relaxed text-neutral-700">
        {{ project.summary }}
      </p>
    </header>

    <img
      v-if="project.coverImage"
      :src="project.coverImage"
      :alt="project.title"
      width="960"
      height="540"
      class="mt-10 aspect-video w-full rounded-lg object-cover"
    >

    <div v-if="project.tech.length" class="mt-10">
      <h2 class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('work.tech') }}
      </h2>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li
          v-for="item in project.tech"
          :key="item"
          class="rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-800"
        >
          {{ item }}
        </li>
      </ul>
    </div>

    <div v-if="paragraphs.length" class="mt-10 space-y-5 text-base leading-relaxed text-neutral-800">
      <p v-for="(paragraph, index) in paragraphs" :key="index">
        {{ paragraph }}
      </p>
    </div>

    <section v-if="project.gallery.length" class="mt-12" :aria-label="t('work.gallery')">
      <h2 class="text-sm font-medium uppercase tracking-widest text-neutral-600">
        {{ t('work.gallery') }}
      </h2>
      <ul class="mt-4 grid gap-4 sm:grid-cols-2">
        <li v-for="(image, index) in project.gallery" :key="image">
          <img
            :src="image"
            :alt="`${project.title} — ${index + 1}`"
            width="640"
            height="400"
            loading="lazy"
            class="aspect-[8/5] w-full rounded-lg border border-neutral-200 object-cover"
          >
        </li>
      </ul>
    </section>

    <div v-if="project.demoUrl || project.repoUrl" class="mt-10 flex flex-wrap gap-3">
      <a
        v-if="project.demoUrl"
        :href="project.demoUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
      >
        {{ t('work.demo') }}
      </a>
      <a
        v-if="project.repoUrl"
        :href="project.repoUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
      >
        {{ t('work.repo') }}
      </a>
    </div>

    <aside class="mt-14 rounded-lg border border-neutral-200 p-6">
      <h2 class="text-lg font-semibold tracking-tight">
        {{ t('work.contact') }}
      </h2>
      <NuxtLink
        :to="localePath('/contact')"
        class="mt-4 inline-flex rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
      >
        {{ t('work.contactCta') }}
      </NuxtLink>
    </aside>
  </article>
</template>
