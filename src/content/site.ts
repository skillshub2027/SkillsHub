import type { SiteConfig } from "./types";

/**
 * Academy-wide settings. Anything set to `null` (or left out) is simply not
 * shown on the site, so nothing unverified is published by accident.
 */
export const site: SiteConfig = {
  name: "Skills Hub Academy",
  shortName: "Skills Hub",
  // Taken from the logo lockup.
  tagline: "Skills that move you forward",
  description:
    "Skills Hub Academy offers practical, instructor-led programs and workshops that help people build skills they can put to work.",

  contentMode: "demo",

  // Contact details and social links are edited in the admin (Contact section).
  // These are only the type-level fallbacks.
  contact: { email: null, phone: null, address: null, openingHours: null, mapEmbedUrl: null },
  social: {},

  services: {
    corporateTraining: true,
    certificates: true,
  },

  certificate: {
    title: "Certificate of Completion",
    issuedBy: "Skills Hub Academy",
    statement:
      "This certifies that the learner named above has completed the program and met its attendance and assessment requirements.",
    signatories: [
      { name: "Signatory name", role: "Academy Director" },
      { name: "Signatory name", role: "Lead Instructor" },
    ],
    verification: null, // e.g. "Each certificate carries a reference number that employers can check with the academy."
  },
};
