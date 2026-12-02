'use client'

import { Dumbbell } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 mt-12">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2.5 font-display font-bold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <Dumbbell className="h-4 w-4" />
            </span>
            SpiritArc
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            AI workout programs, food tracking, and progress for your Android fitness routine.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <div className="font-semibold mb-3">Product</div>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#features" className="hover:text-foreground">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-foreground">Plans & pricing</Link></li>
              <li><Link href="#feedback" className="hover:text-foreground">Beta feedback</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Company</div>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="mailto:support@spiritarc.fit" className="hover:text-foreground">Contact support</a></li>
              <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-foreground">Terms</Link></li>
              <li><Link href="/delete-account" className="hover:text-foreground">Delete account</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-sm text-muted-foreground space-y-3">
          <p>Android beta · Ages 18+</p>
          <p>General fitness and nutrition guidance. AI suggestions may be inaccurate; they are not medical advice.</p>
          <a href="mailto:privacy@spiritarc.fit" className="inline-block underline underline-offset-4">
            Privacy and deletion help
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} SpiritArc. All rights reserved.</div>
        <div>Stronger You, Every Day</div>
      </div>
    </footer>
  );
}
