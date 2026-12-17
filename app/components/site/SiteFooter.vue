<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-neutral-200">
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
      <p>
        &copy; {{ year }} {{ profile?.name || t('site.name') }}
      </p>
      <ul class="flex flex-wrap items-center gap-4">
        <li v-if="profile?.email">
          <a
            :href="`mailto:${profile.email}`"
            class="rounded-sm hover:text-neutral-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            {{ profile.email }}
          </a>
        </li>
        <li v-if="profile?.githubUrl">
          <a
            :href="profile.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-sm hover:text-neutral-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            GitHub
          </a>
        </li>
        <li v-if="profile?.linkedinUrl">
          <a
            :href="profile.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-sm hover:text-neutral-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <NuxtLink
            :to="localePath('/contact')"
            class="rounded-sm hover:text-neutral-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            {{ t('nav.contact') }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </footer>
</template>
