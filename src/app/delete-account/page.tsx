import { LegalReviewPage, legalReviewMetadata } from "@/components/legal/LegalReviewPage";

export const metadata = legalReviewMetadata("delete-account");

export default function DeleteAccountPage() {
  return <LegalReviewPage slug="delete-account" />;
}
