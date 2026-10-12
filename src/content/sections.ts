/**
 * The editable sections of the site, mirroring the main menu.
 *
 * `defaults` is the starting content, assembled from the files in this folder.
 * Once a section is saved in the admin (/admin), the saved version in the
 * content store replaces its default; see `src/lib/store.ts`.
 */
import { categories } from "./categories";
import { faqs } from "./faqs";
import { gallery } from "./gallery";
import { instructors } from "./instructors";
import { about } from "./pages/about";
import { campus } from "./pages/campus";
import { home } from "./pages/home";
import { kids } from "./pages/kids";
import { programs } from "./programs";
import { sessions } from "./sessions";
import { testimonials } from "./testimonials";
import type {
  Category,
  CourseSession,
  Faq,
  GalleryImage,
  Instructor,
  OpeningHours,
  Program,
  Testimonial,
} from "./types";

export type HomeContent = typeof home;
export type AboutContent = typeof about;
export type KidsContent = typeof kids;
export type CampusContent = typeof campus;

interface PageIntro {
  title: string;
  lead: string;
}

interface Step {
  title: string;
  text: string;
}

export interface Sections {
  home: { content: HomeContent; faqs: Faq[]; testimonials: Testimonial[] };
  about: { content: AboutContent };
  programs: {
    page: PageIntro & { ctaTitle: string; ctaLead: string };
    categories: Category[];
    programs: Program[];
  };
  kids: { content: KidsContent };
  instructors: { page: PageIntro & { ctaTitle: string; ctaLead: string }; instructors: Instructor[] };
  campus: { content: CampusContent; gallery: GalleryImage[] };
  booking: {
    page: PageIntro & {
      stepsTitle: string;
      steps: Step[];
      datesTitle: string;
      datesLead: string;
      formTitle: string;
      formLead: string;
      /** Shown under the form: how payment and confirmation work. */
      note: string;
    };
    sessions: CourseSession[];
  };
  contact: {
    page: { headlineStart: string; headlineAccent: string; lead: string; steps: Step[] };
    /** Empty strings and empty lists mean "not set": the site hides them. */
    details: { email: string; phone: string; address: string[]; openingHours: OpeningHours[]; mapEmbedUrl: string };
    social: { linkedin: string; instagram: string; facebook: string; youtube: string; x: string; tiktok: string };
  };
}

export type SectionKey = keyof Sections;

/** In menu order. The admin lists them in this order. */
export const sectionList: { key: SectionKey; slug: string; label: string; path: string }[] = [
  { key: "home", slug: "home", label: "Home", path: "/" },
  { key: "about", slug: "about", label: "About Us", path: "/about" },
  { key: "programs", slug: "programs", label: "Programs", path: "/programs" },
  { key: "kids", slug: "kids", label: "Kids Coding", path: "/kids" },
  { key: "instructors", slug: "instructors", label: "Instructors", path: "/instructors" },
  { key: "campus", slug: "campus", label: "Campus", path: "/campus" },
  { key: "booking", slug: "booking", label: "Booking", path: "/booking" },
  { key: "contact", slug: "contact", label: "Contact", path: "/contact" },
];

export const defaults: Sections = {
  home: { content: home, faqs, testimonials },
  about: { content: about },
  programs: {
    page: {
      title: "Programs",
      lead: "Courses and workshops taught in person at the academy. Filter by subject or level to find the right place to start.",
      ctaTitle: "Not sure where to start?",
      ctaLead: "Tell an advisor what you would like to be able to do, and they will point you to the right program and level.",
    },
    categories,
    programs,
  },
  kids: { content: kids },
  instructors: {
    page: {
      title: "Meet the experts behind your growth.",
      lead: "Skills Hub instructors are practitioners first. They teach what they have done, and they are chosen for how well they explain it.",
      ctaTitle: "Learn with them.",
      ctaLead: "Browse the programs our instructors teach, or ask an advisor to help you choose.",
    },
    instructors,
  },
  campus: { content: campus, gallery },
  booking: {
    page: {
      title: "Book your place",
      lead: "Choose a start date and send your booking request. An advisor confirms your place and takes you through the rest.",
      stepsTitle: "How booking works",
      steps: [
        { title: "Choose a start date", text: "Pick the program and the date that suits you from the list below." },
        { title: "Send your request", text: "Tell us who the place is for and how to reach you." },
        { title: "We confirm your place", text: "An advisor replies with the fee and how to pay, and reserves your seat." },
      ],
      datesTitle: "Upcoming start dates",
      datesLead: "All classes are taught in person at the academy.",
      formTitle: "Request a booking",
      formLead: "Nothing is charged here. Sending this request does not commit you to anything.",
      note: "Your place is confirmed once an advisor has replied and registration is complete.",
    },
    sessions,
  },
  contact: {
    page: {
      headlineStart: "Let's talk about",
      headlineAccent: "what you want to learn.",
      lead: "Ask about a program, dates, fees or anything else. An admissions advisor will reply to you directly.",
      steps: [
        { title: "You send your question", text: "Use the form, or any channel listed on this page." },
        { title: "An advisor replies", text: "A person from admissions answers you directly, using the contact details you gave." },
        { title: "You decide what is next", text: "Ask more, visit, or book. There is no obligation at any point." },
      ],
    },
    details: { email: "", phone: "", address: [], openingHours: [], mapEmbedUrl: "" },
    social: { linkedin: "", instagram: "", facebook: "", youtube: "", x: "", tiktok: "" },
  },
};
