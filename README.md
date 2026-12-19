# portfolio

3D portfolio — Nuxt 4 full-stack (modular monolith), Lao + English.

## Requirements

- Node 24 LTS (see `engines` once pinned) and npm
- Copy `.env.example` to `.env` for local overrides

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Nuxt + vue-tsc typecheck |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit tests |
| `npm run deploy` | Build with the `cloudflare_module` preset and deploy the Worker to Cloudflare |
| `npm run db:migrate` | Apply Drizzle migrations to `NUXT_DATABASE_URL` (local SQLite or Turso) |
| `npm run db:seed` | Seed placeholder content (idempotent) |

## Production

- **Site**: https://portfolio.zict-tech.site (Cloudflare Workers + custom domain, see `wrangler.jsonc`)
- **Public config**: `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_WHATSAPP_NUMBER`, `NUXT_PUBLIC_GITHUB_URL` (client-visible, defaults in `nuxt.config.ts`)
- **Database**: Turso (libSQL). Set `wrangler secret put NUXT_DATABASE_URL` and `NUXT_DATABASE_AUTH_TOKEN`.
- **Transactional email**: Resend. Set `wrangler secret put NUXT_RESEND_API_KEY` (and optionally `NUXT_MAIL_FROM`).
  Without the key, contact-form notifications fall back to logging the envelope.
- **Session/admin secrets**: `NUXT_APP_SECRET` (32+ random bytes), `NUXT_ADMIN_EMAIL`, `NUXT_ADMIN_PASSWORD_HASH`
  (generate with `npm run admin:hash -- '<password>'`).

```bash
npx wrangler login
npx wrangler secret list --name portfolio   # verify required secrets exist
npm run deploy
```

Local `.env` is loaded by `db:migrate` / `db:seed` via `tsx --env-file-if-exists=.env`; production values live in Cloudflare secrets.
