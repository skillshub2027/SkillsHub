import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/shared/JsonLd";
import { ScrollProgress } from "@/components/ui/motion";
import { site } from "@/content/site";
import { getCategoriesWithCounts, getContact, getSocial } from "@/lib/content";
import { organizationJsonLd, siteUrl } from "@/lib/seo";
import { dir, locale, t } from "@/i18n";
import "./globals.css";

// Content can be edited in the admin at any moment, so pages are rendered on
// request from the content store rather than frozen at build time.
export const dynamic = "force-dynamic";

// Outfit shares the round geometry of the logo's wordmark and carries the
// headlines; Plus Jakarta Sans is the reading face.
const display = Outfit({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const isDemo = site.contentMode === "demo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: "/",
    locale,
  },
  twitter: { card: "summary_large_image" },
  // Demonstration content must not be indexed as if it were the real academy.
  robots: isDemo ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#060e1c",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [categories, contact, social] = await Promise.all([getCategoriesWithCounts(), getContact(), getSocial()]);
  const menuCategories = categories
    .filter((category) => category.programCount > 0)
    .map(({ id, slug, name }) => ({ id, slug, name }));

  return (
    <html lang={locale} dir={dir} className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <MotionConfig reducedMotion="user">
          <SiteChrome
            top={
              <>
                <a
                  href="#main"
                  className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:start-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:rounded-full focus-visible:bg-white focus-visible:px-5 focus-visible:py-3 focus-visible:font-semibold focus-visible:text-ink"
                >
                  {t.nav.skipToContent}
                </a>
                <ScrollProgress />
                {isDemo ? (
                  <p role="note" className="on-dark bg-night px-4 py-2 text-center text-[0.8125rem] leading-snug text-white/75">
                    {t.demo.notice}
                  </p>
                ) : null}
                <Header categories={menuCategories} />
                <JsonLd data={organizationJsonLd(contact, social)} />
              </>
            }
            footer={<Footer />}
          >
            {children}
          </SiteChrome>
        </MotionConfig>
      </body>
    </html>
  );
}
