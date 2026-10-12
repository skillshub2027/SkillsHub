import { LegalPage } from "@/components/shared/LegalPage";
import { terms } from "@/content/pages/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use the Skills Hub Academy website and send an enquiry or application.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage title="Terms of Use" path="/terms" sections={terms} />;
}
