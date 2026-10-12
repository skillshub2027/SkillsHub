/**
 * Content model for the Skills Hub website.
 *
 * Everything the site displays about programs, people, dates and the academy
 * itself is described by these types and stored in the files next to this one.
 * Pages never read those files directly: they go through `src/lib/content.ts`,
 * so a CMS or database can replace the files later without touching the UI.
 */

/** A photo in /public/images, with its alt text. Build one with `img()` from `src/lib/media.ts`. */
export interface ImageRef {
  src: string;
  alt: string;
}

/**
 * Marks an entry as demonstration content. The UI labels demo entries, leaves
 * them out of structured data, and the launch checklist lists what must be replaced.
 */
export interface DemoFlag {
  demo?: boolean;
}

export type Level = "beginner" | "intermediate" | "advanced" | "all-levels";
export type PublicationStatus = "draft" | "published" | "archived";

export interface Category extends DemoFlag {
  id: string;
  slug: string;
  name: string;
  /** One sentence shown in the category browser. */
  description: string;
  image: ImageRef;
  /** Lower numbers are listed first. */
  order: number;
}

export interface ProgramModule {
  title: string;
  /** Guided learning hours for this module. */
  hours?: number;
  summary?: string;
  topics: string[];
}

export interface ProgramFee {
  amount: number;
  /** ISO 4217 code, e.g. "USD". */
  currency: string;
  /** e.g. "Includes course materials" or "Instalments available". */
  note?: string;
}

export interface ProgramCertificate {
  /** Name printed on the certificate, e.g. "Certificate of Completion". */
  title: string;
  /** What a learner must do to receive it. */
  requirements: string[];
}

export interface Persona {
  title: string;
  description: string;
}

export interface Faq extends DemoFlag {
  id: string;
  question: string;
  answer: string;
  /** Where the question appears. Program FAQs live on the program itself. */
  topic: "admissions" | "learning" | "certificates" | "corporate";
}

export interface Program extends DemoFlag {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  /** One line used on cards: what the learner will be able to do. */
  summary: string;
  /** Overview paragraphs for the program page. */
  description: string[];
  thumbnail: ImageRef;
  cover: ImageRef;
  level: Level;
  duration: {
    weeks: number;
    hoursPerWeek: number;
  };
  outcomes: string[];
  audience: Persona[];
  prerequisites: string[];
  modules: ProgramModule[];
  /** The piece of work the program builds towards, if there is one. */
  finalProject?: { title: string; description: string } | null;
  methodology: string[];
  instructorIds: string[];
  /** `null` shows "Fees on request". */
  fee: ProgramFee | null;
  /** `null` hides certificate information for this program. */
  certificate: ProgramCertificate | null;
  /** Set to true only when a syllabus document can really be sent on request. */
  syllabusAvailable: boolean;
  faqs: { question: string; answer: string }[];
  /** Shows the "Featured" label and places the program on the homepage. */
  featured: boolean;
  /** ISO date the program was first offered. Drives the "New" label. */
  launchedOn: string;
  /** "coming-soon" shows the "Upcoming" label and a register-interest flow. */
  availability: "open" | "coming-soon";
  status: PublicationStatus;
}

export interface Instructor extends DemoFlag {
  id: string;
  slug: string;
  fullName: string;
  title: string;
  /** Short specialty line for cards. */
  specialty: string;
  portrait: ImageRef;
  /** 40–50 word introduction for cards and listings. */
  intro: string;
  biography: string[];
  expertise: string[];
  qualifications: string[];
  experience: { role: string; organisation: string; period: string }[];
  teachingPhilosophy?: string;
  social: { linkedin?: string; website?: string; x?: string };
  status: PublicationStatus;
}

export type RegistrationStatus = "open" | "waitlist" | "full" | "closed";

export interface CourseSession extends DemoFlag {
  id: string;
  programId: string;
  /** ISO dates (YYYY-MM-DD). */
  startDate: string;
  endDate: string;
  /** e.g. "Mon & Wed". */
  days: string;
  /** e.g. "18:00–20:30". */
  time: string;
  /** Room or space at the academy, if worth stating. */
  location?: string;
  capacity?: number;
  registration: RegistrationStatus;
}

export interface Testimonial {
  id: string;
  studentName: string;
  /** Only with the student's written consent. */
  photo?: ImageRef | null;
  programId: string;
  quote: string;
  videoUrl?: string;
  achievement?: string;
  /** Publish only when consent to use the name, words and photo is on file. */
  consentOnFile: boolean;
}

export interface GalleryImage {
  id: string;
  image: ImageRef;
  caption: string;
}

export interface OpeningHours {
  days: string;
  hours: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /**
   * "demo" shows the preview notice, labels sample entries and blocks search
   * engines. Switch to "live" once the checklist in docs/LAUNCH-CHECKLIST.md is done.
   */
  contentMode: "demo" | "live";
  contact: {
    email: string | null;
    phone: string | null;
    address: string[] | null;
    openingHours: OpeningHours[] | null;
    /** Google Maps (or other) embed URL. Only set for a verified address. */
    mapEmbedUrl: string | null;
  };
  social: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    x?: string;
    tiktok?: string;
  };
  services: {
    /** Set to false to remove corporate training from navigation and pages. */
    corporateTraining: boolean;
    /** Set to false if the academy does not issue completion certificates. */
    certificates: boolean;
  };
  certificate: {
    title: string;
    issuedBy: string;
    /** Printed on the specimen. Keep free of accreditation claims unless verified. */
    statement: string;
    signatories: { name: string; role: string }[];
    verification: string | null;
  };
}
