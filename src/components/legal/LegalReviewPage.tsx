import type { Metadata } from "next";
import Link from "next/link";
import content from "@/content/legal/website-content.json";

export type LegalPageSlug = "terms" | "privacy" | "delete-account";

function getPage(slug: LegalPageSlug) {
  const page = content.pages.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Missing bundled legal review: ${slug}`);
  return page;
}

export function legalReviewMetadata(slug: LegalPageSlug): Metadata {
  const page = getPage(slug);
  const title = `${page.title} | SpiritArc`;
  const description =
    content.publicationStatus === "published"
      ? `${page.title} for the SpiritArc Android beta and website. Effective ${content.effectiveDate}.`
      : `Proposed ${page.title} for SpiritArc. Awaiting owner publication approval.`;
  const url = `https://spiritarc.fit/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: content.publicationStatus === "published",
      follow: content.publicationStatus === "published",
    },
    openGraph: { title, description, url, siteName: "SpiritArc", type: "website" },
  };
}

export function LegalReviewPage({ slug }: { slug: LegalPageSlug }) {
  const page = getPage(slug);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav
          aria-label="Legal documents"
          className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-5"
        >
          <Link href="/" className="mr-auto font-display text-xl font-bold">
            SpiritArc
          </Link>
          <Link
            href="/terms"
            aria-current={slug === "terms" ? "page" : undefined}
            className="underline underline-offset-4"
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            aria-current={slug === "privacy" ? "page" : undefined}
            className="underline underline-offset-4"
          >
            Privacy
          </Link>
          <Link
            href="/delete-account"
            aria-current={slug === "delete-account" ? "page" : undefined}
            className="underline underline-offset-4"
          >
            Delete account
          </Link>
        </nav>
      </header>
      <main id="legal-content" className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{page.title}</h1>
        <p className="my-5 text-sm text-muted-foreground">
          {content.publicationStatus === "published"
            ? `Effective: ${content.effectiveDate}`
            : `Proposed effective date: ${content.proposedEffectiveDate}`}{" "}
          · Last updated: {content.lastUpdated} · Version: {content.version}
        </p>
        {content.publicationStatus !== "published" && (
          <aside
            className="my-5 rounded-3xl border border-amber-500/60 bg-amber-500/10 p-5"
            role="note"
          >
            <p className="font-semibold">
              Publication candidate — awaiting owner approval
            </p>
            <p className="mt-2">
              The wording and date below are proposed for review. These documents
              are not yet effective or published on the production domain.
            </p>
          </aside>
        )}
        {/* Only trusted, escaped build output from SpiritArc's legal generator is rendered here. Never use request or form content. */}
        <article
          className="break-words rounded-3xl border border-border bg-card p-5 text-base leading-7 [&_h2]:mb-3 [&_h2]:mt-9 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_p]:my-4 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_.table]:my-5 [&_.table]:overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:p-3 [&_td]:align-top [&_th]:border [&_th]:border-border [&_th]:p-3 [&_th]:text-left"
          dangerouslySetInnerHTML={{ __html: page.bodyHtml }}
        />
        <p className="mt-8 text-sm leading-6 text-muted-foreground">
          Privacy or deletion assistance:{" "}
          <a className="underline underline-offset-4 text-foreground" href="mailto:privacy@spiritarc.fit">
            privacy@spiritarc.fit
          </a>
          . App and billing support:{" "}
          <a className="underline underline-offset-4 text-foreground" href="mailto:support@spiritarc.fit">
            support@spiritarc.fit
          </a>
          .
        </p>
      </main>
    </div>
  );
}
