import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { COOKIES_PAGE_DATA } from "@/data/legal";

export const metadata = {
  title: "Cookies Policy",
  description:
    "How United Thamizhagam FC uses essential cookies, functional preferences, and matchday analytics.",
};

export default function CookiesPage() {
  return <LegalDocumentLayout data={COOKIES_PAGE_DATA} showCookieManager />;
}
