import { WaitlistForm } from "./WaitlistForm";

export function FinalCTA() {
  return (
    <section id="waitlist" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative rounded-3xl bg-gradient-card border border-primary/35 p-5 text-center overflow-hidden shadow-glow">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-[120%] bg-gradient-primary opacity-15 blur-3xl" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Make your next step{" "}
              <span className="text-gradient-primary">with SpiritArc.</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Join the Android open beta waitlist for product updates and possible invitations. For adults aged 18 and over in India; invitations and promotional discounts are not guaranteed by waitlist signup alone.
            </p>
            <div className="mt-8 max-w-md mx-auto">
              <WaitlistForm />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Joining the waitlist does not create an app account or start a subscription.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
