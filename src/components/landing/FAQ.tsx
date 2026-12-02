import app from "@/content/app.json";

const questions = [
  {
    question: "Who is the beta for?",
    answer:
      "SpiritArc is an Android fitness app for adults aged 18 and over in India. This website collects beta interest; signing up does not create an app account or guarantee an invitation. iOS is not part of the current release.",
  },
  {
    question: "What can I do on Free?",
    answer: `Sign in to create ${app.allowances.free.program} new four-week AI workout program per calendar month, with week 2–4 continuations included. You can also log food, track weight and workout history, build streaks, and earn FitCoins. Free includes ads. AI meal generation and AI Coach chat are unavailable in the open beta.`,
  },
  {
    question: "Does SpiritArc check my exercise form?",
    answer:
      "Camera-based form correction is not available in the current release. Exercise demonstrations and optional voice cues help you follow a workout, but they do not assess your movement or provide injury alerts.",
  },
  {
    question: "How do Pro, Elite, and billing work?",
    answer: `Pro (${app.allowances.pro.program} new four-week workout programs/month, ₹199/month) and Elite (${app.allowances.elite.program} new four-week workout programs/month, ₹499/month) include mid-week program swaps, weekly AI adaptation, unlimited pre-workout exercise replacements, and an ad-free experience. Subscriptions are billed and auto-renew monthly through Google Play; cancel anytime in Google Play. Uninstalling the app or deleting your SpiritArc account does not cancel a subscription. Founder offers are disabled in the open beta.`,
  },
  {
    question: "How do referral rewards work?",
    answer:
      "Eligible adult signed-in users get an 8-character invite code. New accounts can enter one code within 7 days of signup, before starting their first AI workout or paid plan. When the referred friend completes a qualifying AI workout, both participants earn 20% off one monthly Pro or Elite billing period (valid 14 days for free/lapsed users) or 6 bonus days if already subscribed monthly.",
  },
  {
    question: "Can I try the app without an account?",
    answer:
      "Guest mode stores supported progress on your device. AI program generation, subscriptions, and referrals require sign-in. Exiting guest mode deletes local guest progress; sign in or create an account on that device to transfer supported progress.",
  },
  {
    question: "Can I use AI guidance for medical advice?",
    answer:
      "SpiritArc provides general fitness and nutrition guidance. AI suggestions and calorie estimates can be inaccurate. They are not medical advice, diagnosis, or treatment. Ask a qualified professional about injuries, health conditions, or dietary needs.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-sm font-semibold text-secondary uppercase tracking-widest">
          Before you join
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          A few useful answers.
        </h2>
        <div className="mt-10 space-y-4">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="rounded-3xl bg-gradient-card border border-border p-5"
            >
              <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-primary">
                {question}
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
