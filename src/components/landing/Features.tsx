import {
  Brain,
  UtensilsCrossed,
  Flame,
  Gift,
  LineChart,
  Trophy,
  Volume2,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Four-week workout programs",
    desc: "Generate a program using your goals, fitness level, equipment, focus areas, and workout days. Continue through Weeks 2–4 and review past weeks.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food logging, your way",
    desc: "Search foods and record meals with daily nutrition estimates. AI meal generation and meal replacement are unavailable in the open beta.",
  },
  {
    icon: Flame,
    title: "Food and macro tracking",
    desc: "Choose serving sizes and log meals from local and Open Food Facts databases. Review daily calories, protein, carbs, and fat against your goals.",
  },
  {
    icon: Gift,
    title: "Two-sided referral rewards",
    desc: "Share your invite code. When a referred friend completes a qualifying AI workout, both earn 20% off one monthly plan or 6 bonus days if already subscribed.",
  },
  {
    icon: LineChart,
    title: "Your progress in one place",
    desc: "Review logged weight, completed workouts, active minutes, and workout history to see how your routine develops over time.",
  },
  {
    icon: Trophy,
    title: "FitCoins, streaks & themes",
    desc: "Earn FitCoins from completed workouts and weekly calorie goals, unlock achievements, and customize Dark or Light mode with Crimson, Emerald, Shadow, or Blaze accents.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Built around your routine
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Plan. Train.{" "}
            <span className="text-gradient-primary">Keep showing up.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Workouts, food logs, and progress tracking in one Android app.
          </p>
        </div>

        <div className="mt-12 rounded-3xl bg-gradient-card border border-primary/35 p-5 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Volume2 className="h-8 w-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold">
              Follow your workout, set by set.
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Use exercise demonstrations, set tracking, rest timers with upcoming exercise previews, and optional voice cues during your session. Adjust voice rate, pitch, and volume in Sound settings.
            </p>
          </div>
          <ul className="space-y-4 text-sm">
            {[
              "Programs shaped by your workout preferences",
              "Week 2–4 continuations and previous-week review",
              "Unlimited pre-start exercise replacements on Pro & Elite",
              "Workout history and local session resume",
            ].map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl bg-gradient-card border border-border p-5 hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
