const steps = [
  {
    n: "01",
    title: "Set your preferences",
    desc: "Sign in and choose your goals, fitness level, equipment, focus areas, and workout days.",
  },
  {
    n: "02",
    title: "Create your program",
    desc: "Generate a four-week AI program within your plan allowance. Week 2–4 continuations are included.",
  },
  {
    n: "03",
    title: "Follow your session",
    desc: "Use exercise videos, set tracking, rest timers, and optional voice cues.",
  },
  {
    n: "04",
    title: "Log what you eat",
    desc: "Choose foods and serving sizes to track calories and macros. AI meal generation is unavailable in the open beta.",
  },
  {
    n: "05",
    title: "Review your progress",
    desc: "Check workout history, past weeks, and weight trends; build streaks and earn FitCoins.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            How it works
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Build your routine in five steps.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="relative rounded-3xl bg-gradient-card border border-border p-5"
            >
              <div className="font-display text-3xl font-bold text-gradient-primary">
                {s.n}
              </div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 h-px w-4 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
