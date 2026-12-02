import { LegalReviewPage, legalReviewMetadata } from "@/components/legal/LegalReviewPage";

export const metadata = legalReviewMetadata("terms");

export default function TermsPage() {
  return <LegalReviewPage slug="terms" />;
}
