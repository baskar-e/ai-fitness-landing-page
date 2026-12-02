"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";
import { normalizeUtmValue, type UtmParams } from "@/lib/utm";
import Link from "next/link";

export function WaitlistForm({ source = "waitlist" }: { source?: string }) {
  return (
    <Suspense fallback={null}>
      <WaitlistFormInner source={source} />
    </Suspense>
  );
}

function WaitlistFormInner({ source = "waitlist" }: { source?: string }) {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const utm: UtmParams = {
    utm_source: normalizeUtmValue(searchParams.get("utm_source")) || "direct",
    utm_medium: normalizeUtmValue(searchParams.get("utm_medium")),
    utm_campaign: normalizeUtmValue(searchParams.get("utm_campaign")),
  };

  async function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, source, ...utm }),
      });
      const result = (await response.json()) as {
        alreadyJoined?: boolean;
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(result.error || "Unable to join the waitlist right now");
      }

      setDone(true);
      toast.success(
        result.alreadyJoined
          ? result.message || "You have already joined the waitlist."
          : "Your waitlist interest has been saved."
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-3xl glass p-5 text-sm"
      >
        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
        <span>
          Your interest is saved. Invitations will be sent when available.
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          aria-label="Email address for the Android waitlist"
          name="email"
          autoComplete="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="min-w-0 flex-1 rounded-2xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-4xl bg-gradient-primary text-primary-foreground px-6 py-3 text-sm font-semibold shadow-glow hover:opacity-90 transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Join the Waitlist"
          )}
        </button>
      </form>
      <p className="text-xs leading-5 text-muted-foreground">
        We use your email for beta invitations and product updates. You can
        unsubscribe from emails or contact privacy@spiritarc.fit. Read the{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
