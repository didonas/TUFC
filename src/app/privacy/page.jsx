import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { PRIVACY_PAGE_DATA } from "@/data/legal";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy and data governance standards for United Thamizhagam FC trialists, squad members, volunteers, and supporters.",
};

export default function PrivacyPage() {
  return <LegalDocumentLayout data={PRIVACY_PAGE_DATA} />;
}
