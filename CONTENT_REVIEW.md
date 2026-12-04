# SpiritArc website content review

Synchronized with the SpiritArc Android repository (`../FitAura`):

| Website area | Current wording / design | App source |
| --- | --- | --- |
| Brand, platform, eligibility | SpiritArc; Android beta; ages 18+ | `src/constants/config.ts`, `app.json`, `src/shared/utils/betaEligibility.ts` |
| Design system & font | `#0F0F10` / `#171718` dark theme, Crimson `#D7263D`, Blaze `#F97316`, `Plus Jakarta Sans`, `rounded-4xl` buttons, `p-5` cards | `src/constants/theme.ts`, `src/global.css`, `src/app/_layout.tsx`, `AGENTS.md` |
| Workout programs | Four-week programs using goals, fitness level, equipment, focus areas, and workout days; Week 2–4 continuations and past-week viewing | `src/app/program/current.tsx`, `src/features/support/data/faqData.ts` |
| Beta plans & referrals | Free: `1` new AI program/month, ads included; Pro (`4` new programs/month, ₹199) & Elite (`8` new programs/month, ₹499) via Google Play with mid-week swap, weekly adaptation, unlimited pre-start replacements, ad-free; referrals (`20%` off 1 monthly plan or `6` bonus days); Founder, AI meals, meal replacement, and AI Coach unavailable | `supabase/functions/_shared/aiAllowances.ts`, `src/constants/subscription.ts`, `src/features/subscription/components/SubscriptionTierCards.tsx`, `docs/features/commerce/referral_plan.md` |
| Nutrition | Search foods, select serving sizes, log daily calories and macros; AI meal generation and meal replacement disabled in the current beta | `src/app/(tabs)/nutrition.tsx`, `supabase/functions/_shared/aiGeneration.ts` |
| Workout guidance | Exercise videos, set tracking, rest timers with upcoming exercise previews, optional voice cues (rate/pitch/volume) | `src/features/workouts/components/ActiveWorkoutTimer.tsx`, `src/features/workouts/hooks/useVoiceGuidance.ts` |
| Progress & rewards | Workout history, logged weight, streaks, achievements, FitCoins (`+10` workout, `+50` 5-day calorie goal), 4 themes (Crimson, Emerald, Shadow, Blaze) | `src/constants/fitcoins.ts`, `src/app/appearance.tsx`, `src/app/(tabs)/progress.tsx` |
| Contacts | `support@spiritarc.fit`, `privacy@spiritarc.fit` | `src/constants/support.ts` |
| Legal pages | Exact published `beta-2026-12-04-v1` legal output (`Effective: 2026-12-04`) | `docs/legal/public-preview/website-content.json` |

## Keeping content aligned

`npm run sync:app` reads the adjacent `../FitAura` repository (pass `-- --app-root <path>` for another location), copies `website-content.json` verbatim, and regenerates `src/content/app.json`. `npm run check:app` verifies both files match.
