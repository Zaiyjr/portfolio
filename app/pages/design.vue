<script setup lang="ts">
const input = ref('')
const select = ref('published')

const palette = [
  { name: 'page', value: '#f5f2ea' },
  { name: 'surface', value: '#fbfaf5' },
  { name: 'surface-muted', value: '#eae4d6' },
  { name: 'ink', value: '#16150f' },
  { name: 'ink-muted', value: '#5e594e' },
  { name: 'rule', value: '#d9d2c3' },
  { name: 'signal', value: '#bf3a14' },
  { name: 'signal-bright', value: '#d94a1e' },
  { name: 'signal-soft', value: '#f6dfd4' },
  { name: 'danger', value: '#a01f1f' },
  { name: 'success', value: '#1e5b3a' },
]

useSeoMeta({
  title: 'Design system',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div class="wrap py-16 sm:py-24">
    <p class="eyebrow">Internal reference</p>
    <h1 class="display mt-5">Ink &amp; Signal</h1>
    <p class="lead mt-6 max-w-2xl text-ink-muted">
      Warm paper, near-black ink, one vermilion signal. Editorial type, hairline rules, no glass.
    </p>

    <section class="mt-16 border-t border-rule pt-10">
      <h2 class="title">Palette</h2>
      <ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="swatch in palette" :key="swatch.name" class="card overflow-hidden">
          <div class="h-20" :style="{ background: `var(--${swatch.name})` }" />
          <div class="flex items-center justify-between gap-3 border-t border-rule px-4 py-3 text-sm">
            <span class="font-mono text-xs">{{ swatch.name }}</span>
            <span class="text-ink-muted">{{ swatch.value }}</span>
          </div>
        </li>
      </ul>
    </section>

    <section class="mt-16 border-t border-rule pt-10">
      <h2 class="title">Type</h2>
      <div class="mt-8 space-y-10">
        <div>
          <p class="eyebrow">Display / h1</p>
          <p class="display mt-3">Build with intent.</p>
        </div>
        <div>
          <p class="eyebrow">Headline / h2</p>
          <p class="headline mt-3">Work that ships.</p>
        </div>
        <div>
          <p class="eyebrow">Title / h3</p>
          <p class="title mt-3">A quieter section title</p>
        </div>
        <div>
          <p class="eyebrow">Lead</p>
          <p class="lead mt-3 max-w-2xl text-ink-muted">A short introduction that sets up the section without repeating the heading.</p>
        </div>
        <div>
          <p class="eyebrow">Body</p>
          <p class="mt-3 max-w-2xl">
            Body copy uses Public Sans with Noto Sans Lao Looped for Lao script. Line height stays generous,
            links carry a signal underline, and nothing relies on colour alone.
          </p>
        </div>
        <div>
          <p class="eyebrow">Label / mono</p>
          <p class="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">01 — Selected work</p>
        </div>
      </div>
    </section>

    <section class="mt-16 border-t border-rule pt-10">
      <h2 class="title">Buttons and badges</h2>
      <div class="mt-8 flex flex-wrap items-center gap-4">
        <UiButton>Primary action</UiButton>
        <UiButton variant="secondary">Secondary</UiButton>
        <UiButton variant="ghost">Ghost</UiButton>
        <UiButton disabled>Disabled</UiButton>
      </div>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <UiBadge>Nuxt 4</UiBadge>
        <UiBadge>TypeScript</UiBadge>
        <UiBadge variant="signal">Featured</UiBadge>
      </div>
    </section>

    <section class="mt-16 border-t border-rule pt-10">
      <h2 class="title">Fields</h2>
      <form class="mt-8 grid max-w-2xl gap-6" @submit.prevent>
        <UiInput id="demo-name" v-model="input" label="Name" hint="Shown on your public profile." autocomplete="name" />
        <UiInput id="demo-email" label="Email" type="email" error="Enter a valid email address." autocomplete="email" />
        <UiSelect
          id="demo-status"
          v-model="select"
          label="Status"
          :options="[
            { value: 'draft', label: 'Draft' },
            { value: 'published', label: 'Published' },
          ]"
        />
        <UiTextarea id="demo-message" label="Message" hint="At least 10 characters." rows="4" />
      </form>
    </section>

    <section class="mt-16 grid gap-6 border-t border-rule pt-10 md:grid-cols-2">
      <div class="band-ink p-8">
        <p class="eyebrow text-paper-50/70">Ink band</p>
        <p class="headline mt-4">Quiet contrast.</p>
        <p class="mt-4 text-sm text-paper-50/80">Used for the footer and closing statements.</p>
      </div>
      <div class="band-signal p-8">
        <p class="eyebrow text-paper-50/80">Signal band</p>
        <p class="headline mt-4">One loud moment.</p>
        <p class="mt-4 text-sm">Reserved for the contact call to action.</p>
        <UiButton to="/contact" class="mt-6">Start a conversation</UiButton>
      </div>
    </section>
  </div>
</template>
