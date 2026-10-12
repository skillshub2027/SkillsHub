import { t } from "@/i18n";
import { site } from "./site";

export interface NavItem {
  label: string;
  href: string;
  /** Shows the programs panel (categories and related links) on desktop. */
  panel?: "programs";
}

/** The main menu, in display order. Booking is the button beside it. */
export const mainNav: NavItem[] = [
  { label: t.nav.home, href: "/" },
  { label: t.nav.about, href: "/about" },
  { label: t.nav.programs, href: "/programs", panel: "programs" },
  { label: t.nav.kids, href: "/kids" },
  { label: t.nav.instructors, href: "/instructors" },
  { label: t.nav.campus, href: "/campus" },
  { label: t.nav.contact, href: "/contact" },
];

/** Secondary destinations, shown in the programs panel, the mobile menu and the footer. */
export const secondaryNav: NavItem[] = [
  ...(site.services.corporateTraining ? [{ label: t.nav.corporate, href: "/corporate-training" }] : []),
  ...(site.services.certificates ? [{ label: t.nav.certificates, href: "/certificates" }] : []),
  { label: t.nav.booking, href: "/booking" },
];

export const primaryCta = { label: t.actions.bookPlace, href: "/booking" };
