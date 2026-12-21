<script setup lang="ts">
const { t } = useI18n()

interface ToolItem {
  name: string
  icon?: string
}

const tools: ToolItem[] = [
  { name: 'TypeScript', icon: 'logos:typescript-icon' },
  { name: 'Vue.js', icon: 'logos:vue' },
  { name: 'Nuxt', icon: 'logos:nuxt-icon' },
  { name: 'React', icon: 'logos:react' },
  { name: 'Next.js', icon: 'logos:nextjs-icon' },
  { name: 'Flutter', icon: 'logos:flutter' },
  { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
  { name: 'Node.js', icon: 'logos:nodejs-icon' },
  { name: 'Go', icon: 'logos:go' },
  { name: 'PostgreSQL', icon: 'logos:postgresql' },
  { name: 'Docker', icon: 'logos:docker-icon' },
  { name: 'Git', icon: 'logos:git-icon' },
  { name: 'Github', icon: 'skill-icons:github-light'},
  { name: 'Antigravity IDE' },
]
</script>

<template>
  <section id="tools" class="scroll-mt-[7rem] sm:scroll-mt-20">
    <div class="wrap py-20 sm:py-28">
      <UiSectionHeading
        :label="t('home.tools.label')"
        :title="t('home.tools.title')"
        :lead="t('home.tools.lead')"
      />

      <ul class="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        <li
          v-for="tool in tools"
          :key="tool.name"
          class="group flex flex-col items-center justify-center gap-3.5 rounded-2xl bg-surface px-4 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-1 hover:bg-surface-muted hover:shadow-[0_16px_36px_rgba(0,0,0,0.4),inset_0_1px_0_var(--signal-glow)]"
        >
          <Icon
            v-if="tool.icon"
            :name="tool.icon"
            size="34"
            aria-hidden="true"
            class="transition-transform duration-200 group-hover:scale-110"
          />
          <svg
            v-else
            viewBox="0 0 40 40"
            class="size-[34px] transition-transform duration-200 group-hover:scale-110"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ag-official" x1="6" y1="34" x2="34" y2="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" style="stop-color: var(--brand-ag-red)" />
                <stop offset="32%" style="stop-color: var(--brand-ag-yellow)" />
                <stop offset="66%" style="stop-color: var(--brand-ag-green)" />
                <stop offset="100%" style="stop-color: var(--brand-ag-blue)" />
              </linearGradient>
            </defs>
            <path
              d="M20 5C16.2 5 13.6 7.5 11.7 12.2L5.5 28.6C4.4 31.4 5.9 34 8.6 34C10.5 34 11.9 32.8 12.7 30.8L16.3 21.8C17.4 19 18.6 17.5 20 17.5C21.4 17.5 22.6 19 23.7 21.8L27.3 30.8C28.1 32.8 29.5 34 31.4 34C34.1 34 35.6 31.4 34.5 28.6L28.3 12.2C26.4 7.5 23.8 5 20 5Z"
              fill="url(#ag-official)"
            />
          </svg>
          <span class="text-center text-xs font-medium tracking-wide text-ink-muted transition-colors group-hover:text-ink">
            {{ tool.name }}
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
