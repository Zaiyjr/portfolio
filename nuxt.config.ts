import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'https://portfolio.zict-tech.site'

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
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  runtimeConfig: {
    public: {
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? '8562055006901',
      githubUrl: process.env.NUXT_PUBLIC_GITHUB_URL ?? 'https://github.com/Zaiyjr',
    },
    appSecret: '', // NUXT_APP_SECRET (seals admin session cookies)
    databaseUrl: '', // NUXT_DATABASE_URL (defaults to file:./data/portfolio.db; use libsql://... for Turso)
    databaseAuthToken: '', // NUXT_DATABASE_AUTH_TOKEN
    adminEmail: '', // NUXT_ADMIN_EMAIL
    adminPasswordHash: '', // NUXT_ADMIN_PASSWORD_HASH
    resendApiKey: '', // NUXT_RESEND_API_KEY
    mailFrom: 'Portfolio <noreply@portfolio.zict-tech.site>', // NUXT_MAIL_FROM
    session: {
      name: 'portfolio-admin',
    },
  },
  typescript: { strict: true },
})
