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
    'nuxt-auth-utils',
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
    strategy: 'no_prefix',
    langDir: 'locales',
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
  },
  runtimeConfig: {
    public: {
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? '8562055006901',
      githubUrl: process.env.NUXT_PUBLIC_GITHUB_URL ?? 'https://github.com/Zaiyjr',
    },
    appSecret: '', // NUXT_APP_SECRET (seals admin session cookies)
    databaseUrl: '', // NUXT_DATABASE_URL (defaults to file:./data/portfolio.db)
    databaseAuthToken: '', // NUXT_DATABASE_AUTH_TOKEN
    adminEmail: '', // NUXT_ADMIN_EMAIL
    adminPasswordHash: '', // NUXT_ADMIN_PASSWORD_HASH
    session: {
      name: 'portfolio-admin',
    },
  },
  typescript: { strict: true },
})
