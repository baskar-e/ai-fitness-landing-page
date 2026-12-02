import { LegalReviewPage, legalReviewMetadata } from "@/components/legal/LegalReviewPage";

export const metadata = legalReviewMetadata("privacy");

export default function PrivacyPage() {
  return <LegalReviewPage slug="privacy" />;
}
