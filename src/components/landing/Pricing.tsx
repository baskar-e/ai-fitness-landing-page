import { Check, X } from "lucide-react";
import Link from "next/link";
import app from "@/content/app.json";

const tiers = [
  {
    eyebrow: "Starter Plan",
    name: "Free",
    price: "₹0",
    suffix: "/ month",
    desc: "Essential workout tracking and one monthly AI program to get started.",
    included: [
      `${app.allowances.free.program} new four-week program/month`,
      "Week 2–4 continuations included",
      "Monthly AI adaptation",
      "Workout & nutrition logging",
      "Progress, streaks & FitCoins",
    ],
    excluded: [
      "Unlimited exercise replacements",
      "Ad-free experience",
    ],
    cta: "Join the waitlist",
    featured: false,
  },
  {
    eyebrow: "Focused Training",
    name: "Pro",
    price: "₹199",
    suffix: "/ month",
    desc: "Ad-free AI workout programs, weekly adaptation, and exercise replacements.",
    included: [
      `${app.allowances.pro.program} new four-week programs/month`,
      "Week 2–4 continuations included",
      "Mid-week program swap",
      "Weekly AI adaptation",
      "Unlimited exercise replacements before workout start",
      "Ad-free experience",
    ],
    excluded: [],
    cta: "Subscribe in Android app",
    featured: false,
  },
  {
    eyebrow: "Most AI Power",
    name: "Elite",
    price: "₹499",
    suffix: "/ month",
    desc: "Maximum monthly AI workout programs, weekly adaptation, and swaps, ad-free.",
    included: [
      `${app.allowances.elite.program} new four-week programs/month`,
      "Week 2–4 continuations included",
      "Mid-week program swap",
      "Weekly AI adaptation",
      "Unlimited exercise replacements before workout start",
      "Ad-free experience",
    ],
    excluded: [],
    cta: "Subscribe in Android app",
    featured: true,
    badge: "Top Tier",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Plans & Open Beta
          </p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Build your routine.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free or unlock Pro and Elite monthly subscriptions in Google Play on Android. Eligible referrals reward both friends with 20% off one monthly billing period (or 6 bonus days if already subscribed monthly).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={
                "flex flex-col rounded-3xl bg-gradient-card border p-5 " +
                (tier.featured
                  ? "border-primary/60 shadow-glow"
                  : "border-border")
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {tier.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {tier.name}
                  </h3>
                </div>
                {tier.badge && (
                  <span className="text-xs font-semibold bg-primary/15 text-primary rounded-full px-3 py-1">
                    {tier.badge}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl font-bold font-display text-gradient-primary">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {tier.suffix}
                </span>
              </div>

              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                {tier.desc}
              </p>

              <div className="my-5 h-px bg-border" />

              <ul className="space-y-3 mb-6">
                {tier.included.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className="h-4 w-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
                {tier.excluded.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <X
                      className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#waitlist"
                className={
                  "mt-auto inline-flex w-full justify-center rounded-4xl px-5 py-3 font-semibold transition " +
                  (tier.featured
                    ? "bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
                    : "glass hover:border-primary/60")
                }
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          India monthly pricing shown for reference; Google Play displays the final checkout price and taxes before payment. Subscriptions auto-renew monthly in Google Play until cancelled. Pro Founder offers, AI meal plans, individual-meal replacement, AI Coach chat, and camera form correction remain unavailable in the open beta. Joining the website waitlist does not activate app access or start a subscription.
        </p>
      </div>
    </section>
  );
}
