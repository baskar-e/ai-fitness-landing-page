import Link from "next/link";
import { Dumbbell, Flame, Sparkles, Utensils } from "lucide-react";
import { WaitlistForm } from "./WaitlistForm";

const schedulePreview = [
  { day: "Mon", date: "02", done: true },
  { day: "Tue", date: "03", done: true },
  { day: "Wed", date: "04", today: true },
  { day: "Thu", date: "05" },
  { day: "Fri", date: "06" },
  { day: "Sat", date: "07" },
  { day: "Sun", date: "08" },
];

export function Hero() {
  return (
    <section id="top" className="relative pt-28 xl:pt-36 pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Android beta · Ages 18+
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Fitness built{" "}
            <span className="text-gradient-primary">around you.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Personalized four-week AI workout programs, food and macro tracking, and progress in one Android app. Start on Free, or unlock monthly Pro and Elite workout perks, ad-free training, and referral rewards.
          </p>
          <div className="mt-8 max-w-md">
            <WaitlistForm source="hero" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link
              href="#feedback"
              className="rounded-4xl glass px-5 py-2.5 font-medium hover:border-primary/60 transition-colors"
            >
              Share beta feedback →
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Start with Free · 1 new 4-week AI program/month · Pro & Elite on Google Play
          </p>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute inset-0 bg-gradient-primary opacity-15 blur-3xl rounded-full" />
          <figure className="relative w-full max-w-md animate-float rounded-[2.25rem] border border-border bg-background/95 p-5 shadow-elevated">
            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">SpiritArc</p>
                  <h2 className="text-xl font-bold">Plan Schedule</h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-glow">
                  <Flame className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  5
                </span>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
                {schedulePreview.map((slot) => (
                  <div
                    key={slot.day}
                    className={
                      "rounded-full py-2 text-[11px] border " +
                      (slot.today
                        ? "bg-primary text-primary-foreground border-primary font-bold"
                        : slot.done
                          ? "bg-primary/12 text-foreground border-primary/40 font-semibold"
                          : "bg-background text-muted-foreground border-border")
                    }
                  >
                    <div>{slot.day}</div>
                    <div className="mt-1">{slot.date}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-3xl bg-gradient-primary p-5 text-primary-foreground shadow-glow">
                <p className="text-xs font-bold uppercase tracking-wider opacity-85">
                  Week 1 · AI Workout Program
                </p>
                <p className="mt-1.5 text-2xl font-bold">Four weeks. Your goals.</p>
                <p className="mt-1.5 text-sm opacity-90">
                  Built from your equipment, level, and days. Weeks 2–4 continuations included.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-3xl border border-border bg-background p-5">
                  <Dumbbell className="h-5 w-5 text-primary" aria-hidden="true" />
                  <p className="mt-3 font-semibold">Train</p>
                  <p className="text-xs text-muted-foreground">Videos, rest timers & voice cues</p>
                </div>
                <div className="rounded-3xl border border-border bg-background p-5">
                  <Utensils className="h-5 w-5 text-secondary" aria-hidden="true" />
                  <p className="mt-3 font-semibold">Log meals</p>
                  <p className="text-xs text-muted-foreground">Calories and daily macros</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Review Weeks 1–4 & workout history",
                  "Weight logs, streaks & achievements",
                  "FitCoins & 4 customizable app themes",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-muted/70 px-3.5 py-2.5 text-sm"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mt-4 text-center text-xs text-muted-foreground">
              Feature illustration · App screens may differ.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
