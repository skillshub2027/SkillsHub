import { LegalPage } from "@/components/shared/LegalPage";
import { privacy } from "@/content/pages/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Skills Hub Academy collects, uses and protects the personal information you share through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" sections={privacy} />;
}
