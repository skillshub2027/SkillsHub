import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Program, SiteConfig } from "@/content/types";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Path of a photo in /public to use as the share image. */
  image?: string;
}

/** Title, description, canonical URL and Open Graph tags for one page. */
export function pageMetadata({ title, description, path, image }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** Only verified facts go in here: name, URL, logo, slogan and any contact details that are set. */
export function organizationJsonLd(contact: SiteConfig["contact"], social: SiteConfig["social"]) {
  const sameAs = Object.values(social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    url: siteUrl,
    logo: absoluteUrl("/brand/logo-stacked.png"),
    slogan: site.tagline,
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.address ? { address: contact.address.join(", ") } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Returns null for demo programs so sample courses are never described to search engines as real. */
export function courseJsonLd(program: Program) {
  if (program.demo || site.contentMode === "demo") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.title,
    description: program.summary,
    url: absoluteUrl(`/programs/${program.slug}`),
    provider: { "@type": "EducationalOrganization", name: site.name, url: siteUrl },
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
