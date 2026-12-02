# Deploy Spiritarc on Vercel

The target domain is https://spiritarc.fit, registered at Spaceship.
Use Vercel's Next.js runtime: a static export cannot run the signup API routes.

## Configure locally

Use Node.js 22 or 24, then:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Fill the blank settings in `.env.local`. Keep credentials out of Git and chat.
Create the tables using [SUPABASE_SETUP.md](SUPABASE_SETUP.md), enable row level
security on both tables, and review existing policies if the tables already exist.
Create MailerLite groups for the two forms and a `waitlist_position` custom field.
Configure confirmation emails and group automations in MailerLite; the website
syncs subscribers but does not itself send a confirmation email.

```powershell
npm run check:env
npm run dev
```

Open http://localhost:3000. `SITE_URL` defaults to `https://spiritarc.fit` and is
used for canonical metadata and the sitemap.

## Check production readiness

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

The page builds without service credentials. Live submissions require valid
Supabase and MailerLite settings, the tables, and configured custom fields.
Retrying a signup retries the MailerLite upsert after a previous sync failure.
