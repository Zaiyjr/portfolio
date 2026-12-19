<script setup lang="ts">
import type { ProfileDto } from '~~/shared/types/dto'

defineProps<{ profile: ProfileDto | null }>()

const { t } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const whatsappNumber = computed(() => config.public.whatsappNumber.replace(/[^\d]/g, ''))
const whatsappHref = computed(() => (whatsappNumber.value ? `https://wa.me/${whatsappNumber.value}` : ''))
</script>

<template>
  <section class="py-16 sm:py-24">
    <div class="wrap">
      <div class="band-signal relative overflow-hidden rounded-3xl p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] sm:p-14 lg:p-16">
        <div class="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p class="eyebrow text-signal">
              {{ t('home.contact.label') }}
            </p>

            <h2 class="headline mt-4 max-w-3xl text-ink">
              {{ t('home.contact.title') }}
            </h2>

            <p class="lead mt-4 max-w-xl text-ink-muted">
              {{ t('home.contact.lead') }}
            </p>
          </div>

          <div class="flex flex-col items-start gap-3 lg:items-end">
            <div class="flex flex-wrap items-center gap-3">
              <UiButton :to="localePath('/contact')" variant="inverse">
                {{ t('home.contact.cta') }}
                <span class="arrow" aria-hidden="true">&rarr;</span>
              </UiButton>
              <UiButton v-if="whatsappHref" :href="whatsappHref" external variant="secondary">
                <Icon name="logos:whatsapp-icon" size="18" aria-hidden="true" />
                <span>WhatsApp</span>
              </UiButton>
            </div>
            <a
              v-if="profile?.email"
              :href="`mailto:${profile.email}`"
              class="link inline-flex min-h-11 items-center text-sm text-ink-muted hover:text-signal"
            >
              {{ profile.email }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
