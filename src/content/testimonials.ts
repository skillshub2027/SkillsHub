import type { Testimonial } from "./types";

/**
 * Real student stories only. This list is intentionally empty: the site never
 * publishes invented endorsements. While it is empty the homepage shows the
 * section layout with clearly labelled placeholders in demo mode, and hides
 * the section completely in live mode.
 *
 * Example entry:
 * {
 *   id: "t-01",
 *   studentName: "Full name",
 *   photo: img("students/full-name.jpg", "Portrait of Full Name"),
 *   programId: "p-web-development",
 *   quote: "The student's own words.",
 *   achievement: "Built and launched a booking site for a family business.",
 *   videoUrl: "https://...",
 *   consentOnFile: true,
 * }
 */
export const testimonials: Testimonial[] = [];
