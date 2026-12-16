import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { TERMS_PAGE_DATA } from "@/data/legal";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms covering United Thamizhagam FC website usage, open squad trials, Chennai ground conduct, and club intellectual property.",
};

export default function TermsPage() {
  return <LegalDocumentLayout data={TERMS_PAGE_DATA} />;
}
