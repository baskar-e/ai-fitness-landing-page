'use client'

import { Dumbbell } from "lucide-react";
import Link from "next/link";

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="glass rounded-3xl flex items-center justify-between px-5 py-3">
          <Link href="#top" className="flex items-center gap-2.5 font-display font-bold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
              <Dumbbell className="h-4 w-4" />
            </span>
            <span>SpiritArc</span>
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#how" className="hover:text-foreground transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
            <Link href="#feedback" className="hover:text-foreground transition-colors">Feedback</Link>
          </nav>
          <Link
            href="#waitlist"
            className="rounded-4xl bg-gradient-primary text-primary-foreground px-5 py-2 text-sm font-semibold shadow-glow hover:opacity-90 transition-opacity"
          >
            Join waitlist
          </Link>
        </div>
      </div>
    </header>
  );
}
