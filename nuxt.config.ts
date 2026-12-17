import tailwindcss from '@tailwindcss/vite'

// Replace the .example fallback with the real production origin in .env before launch.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'https://portfolio.example'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@tresjs/nuxt',
  ],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  site: {
    url: siteUrl,
    name: 'Portfolio',
  },
  ogImage: { enabled: false },
  aiReady: { enabled: false },
  i18n: {
    locales: [
      { code: 'lo', language: 'lo', name: 'ລາວ', file: 'lo.json' },
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
    ],
    defaultLocale: 'lo',
    strategy: 'prefix_except_default',
    langDir: 'locales',
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
  },
  typescript: { strict: true },
})
