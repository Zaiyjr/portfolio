<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="band-ink">
    <div class="wrap py-14 sm:py-20">
      <div class="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-50/60">
            {{ t('footer.label') }}
          </p>
          <p class="mt-4 font-display text-4xl leading-none">
            {{ profile?.name || t('site.name') }}
          </p>
          <p class="mt-3 text-sm text-paper-50/70">
            {{ profile?.headline || t('site.role') }}
          </p>
          <a
            v-if="profile?.email"
            :href="`mailto:${profile.email}`"
            class="link mt-6 inline-flex min-h-11 items-center text-sm text-paper-50"
          >
            {{ profile.email }}
          </a>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-50/60">
              {{ t('footer.site') }}
            </p>
            <ul class="mt-3 space-y-1 text-sm">
              <li>
                <NuxtLink :to="localePath('/')" class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50">
                  {{ t('nav.home') }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink :to="`${localePath('/')}#work`" class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50">
                  {{ t('nav.work') }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink :to="localePath('/contact')" class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50">
                  {{ t('nav.contact') }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-50/60">
              {{ t('footer.elsewhere') }}
            </p>
            <ul class="mt-3 space-y-1 text-sm">
              <li v-if="profile?.githubUrl">
                <a
                  :href="profile.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50"
                >
                  GitHub
                </a>
              </li>
              <li v-if="profile?.linkedinUrl">
                <a
                  :href="profile.linkedinUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div class="col-span-2 sm:col-span-1">
            <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-50/60">
              {{ t('footer.contact') }}
            </p>
            <ul class="mt-3 space-y-1 text-sm">
              <li v-if="profile?.email">
                <a :href="`mailto:${profile.email}`" class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50">
                  {{ t('contact.direct.email') }}
                </a>
              </li>
              <li>
                <NuxtLink :to="localePath('/contact')" class="link-draw inline-flex min-h-11 items-center text-paper-50/85 hover:text-paper-50">
                  {{ t('nav.contact') }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper-50/15 pt-6 text-xs text-paper-50/60">
        <p>&copy; {{ year }} {{ profile?.name || t('site.name') }}</p>
        <p>{{ t('footer.builtWith') }}</p>
      </div>
    </div>
  </footer>
</template>
