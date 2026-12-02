import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FAQ } from "@/components/landing/FAQ";
import { Pricing } from "@/components/landing/Pricing";
import { FeedbackForm } from "@/components/landing/FeedbackForm";
import { FinalCTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { Toaster } from "@/components/ui/sonner";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SpiritArc",
  url: "https://spiritarc.fit",
  applicationCategory: "HealthApplication",
  operatingSystem: "Android",
  description:
    "AI workout programs, food and macro tracking, and progress on Android. Free starter tier plus monthly Pro and Elite plans and referral rewards. Open beta for adults aged 18+ in India.",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Toaster theme="dark" position="top-center" richColors />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest">
              Introducing SpiritArc
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
              A fitness companion for{" "}
              <span className="text-gradient-primary">
                the routine you want to build.
              </span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Choose your goals, equipment, and workout days. Create a four-week AI
              workout program, log your meals, and keep track of your progress.
            </p>
          </div>
        </section>
        <Features />
        <HowItWorks />
        <section id="feedback" className="py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold text-secondary uppercase tracking-widest">
                Beta program
              </p>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">
                Shape the product.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Tell us what would make SpiritArc useful to you. This form records
                beta interest and feedback; it does not activate access or a paid
                plan.
              </p>
            </div>
            <FeedbackForm />
          </div>
        </section>
        <FAQ />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
