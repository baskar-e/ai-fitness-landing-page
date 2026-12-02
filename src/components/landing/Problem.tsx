import { XCircle } from "lucide-react";

const problems = [
  {
    title: "Plans that miss your setup",
    desc: "A useful routine should account for your goals, equipment, focus areas, and available workout days.",
  },
  {
    title: "Finding a consistent rhythm",
    desc: "Keeping your four-week plan, past weeks, and workout history together makes it easier to return to your routine.",
  },
  {
    title: "Keeping meals in view",
    desc: "Food logs and daily calorie and macro totals help you understand what you have recorded.",
  },
  {
    title: "Knowing what comes next",
    desc: "Exercise videos, prescribed sets, rest timers with next-exercise previews, and voice cues help you follow a session.",
  },
  {
    title: "Seeing your progress",
    desc: "Weight logs, workout history, streaks, and FitCoins give you a clear record to look back on.",
  },
];

export function Problem() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest">
            The reality
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Make your routine{" "}
            <span className="text-gradient-accent">easier to follow.</span>
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl bg-gradient-card border border-border p-5 hover:border-secondary/50 transition-colors"
            >
              <XCircle className="h-6 w-6 text-secondary mb-4" />
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
