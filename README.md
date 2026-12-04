# SpiritArc website

Next.js 16.2.7 website for the SpiritArc Android fitness app, hosted on Vercel at `https://spiritarc.fit`. The landing page collects adult beta interest and feedback. It does not create app accounts or activate subscriptions.

See [DEPLOYMENT.md](DEPLOYMENT.md) and [MAILERLITE_SETUP.md](MAILERLITE_SETUP.md) for local setup, environment settings, production checks, and Vercel / Spaceship domain setup.

Use Node.js 22 or 24, then run:

```powershell
npm ci
npm run check:app
npm run dev
```

`check:app` expects the Android repository at `../FitAura`. For a different location, use `npm run check:app -- --app-root <path>`. Use `npm run sync:app` with the same option after changing app allowances or regenerating legal documents. The generated website files are committed so Vercel does not need access to the Android repository.

`npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` validate TypeScript, ESLint, API route tests, and the Next.js production build.

The public forms use server-side Supabase and MailerLite configuration; see [SUPABASE_SETUP.md](SUPABASE_SETUP.md). Never put service-role or mailing API secrets in browser-exposed environment variables. Rendering the landing page and legal routes does not require provider credentials.

`/terms`, `/privacy`, and `/delete-account` render the published `beta-2026-12-04-v1` legal content synchronized from the app repository.
