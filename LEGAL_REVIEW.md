# SpiritArc legal routes

## Current state

`/terms`, `/privacy`, and `/delete-account` are native Next.js App Router pages rendering the published `beta-2026-12-04-v1` legal documents (effective `2026-12-04`) from `src/content/legal/website-content.json`.

## Content source and synchronization

The source of truth is the SpiritArc Android repository's `docs/legal/publication/POLICIES_2026-12-04.md`, `DELETE_ACCOUNT_2026-11-09.md`, `release.json`, and `scripts/build-legal-previews.js`, which emit `docs/legal/public-preview/website-content.json`. Run `npm run sync:app` (or `npm run check:app`) to synchronize and verify `src/content/legal/website-content.json` and `src/content/app.json`.

Only trusted generated HTML from `src/content/legal/website-content.json` is passed to `LegalReviewPage.tsx`; request, query, form, and database input must never be substituted into this renderer.
