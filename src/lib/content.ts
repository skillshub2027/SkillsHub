/**
 * The single place pages get their content from.
 *
 * Everything here reads the content store (src/lib/store.ts): the version
 * saved in the admin if there is one, otherwise the defaults in src/content.
 * The functions are async so a database or CMS can replace the store later
 * without touching any page or component.
 */
import type { Sections } from "@/content/sections";
import type { Category, CourseSession, Faq, GalleryImage, Instructor, Program, SiteConfig, Testimonial } from "@/content/types";
import { getSection } from "@/lib/store";

export type ProgramLabel = "featured" | "new" | "upcoming";

/** A program counts as "New" for this many days after `launchedOn`. */
const NEW_PROGRAM_DAYS = 120;
const DAY_MS = 24 * 60 * 60 * 1000;

const isPublished = (entry: { status: string }) => entry.status === "published";

/** Today's date as YYYY-MM-DD, used to decide what is still upcoming. */
function today(): string {
  return new Date().toISOString().slice(0, 10);
}

// ── Categories ──────────────────────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  return [...getSection("programs").categories].sort((a, b) => a.order - b.order);
}

export async function getCategory(id: string): Promise<Category | undefined> {
  return getSection("programs").categories.find((category) => category.id === id);
}

/** Categories with the number of published programs in each. */
export async function getCategoriesWithCounts(): Promise<(Category & { programCount: number })[]> {
  const published = await getPrograms();
  return (await getCategories()).map((category) => ({
    ...category,
    programCount: published.filter((program) => program.categoryId === category.id).length,
  }));
}

// ── Programs ────────────────────────────────────────────────────────────────

export async function getPrograms(): Promise<Program[]> {
  return getSection("programs").programs.filter(isPublished);
}

export async function getProgram(slug: string): Promise<Program | undefined> {
  return getSection("programs").programs.find((program) => program.slug === slug && isPublished(program));
}

export async function getProgramById(id: string): Promise<Program | undefined> {
  return getSection("programs").programs.find((program) => program.id === id && isPublished(program));
}

/**
 * Where a program's page lives. The kids program is presented on its own
 * page (/kids), so it has one home rather than two.
 */
export async function getProgramHref(program: Pick<Program, "slug">): Promise<string> {
  return program.slug === getSection("kids").content.programSlug ? "/kids" : `/programs/${program.slug}`;
}

export async function getRelatedPrograms(program: Program, limit = 3): Promise<Program[]> {
  const others = (await getPrograms()).filter((other) => other.id !== program.id);
  const sameCategory = others.filter((other) => other.categoryId === program.categoryId);
  const rest = others.filter((other) => other.categoryId !== program.categoryId);
  return [...sameCategory, ...rest].slice(0, limit);
}

export async function getProgramsByInstructor(instructorId: string): Promise<Program[]> {
  return (await getPrograms()).filter((program) => program.instructorIds.includes(instructorId));
}

/** Labels are derived from data, never assigned by hand. */
export function getProgramLabels(program: Program, now: Date = new Date()): ProgramLabel[] {
  const labels: ProgramLabel[] = [];
  if (program.availability === "coming-soon") labels.push("upcoming");
  const age = now.getTime() - new Date(program.launchedOn).getTime();
  if (program.availability === "open" && age >= 0 && age <= NEW_PROGRAM_DAYS * DAY_MS) labels.push("new");
  if (program.featured) labels.push("featured");
  return labels;
}

// ── Instructors ─────────────────────────────────────────────────────────────

export async function getInstructors(): Promise<Instructor[]> {
  return getSection("instructors").instructors.filter(isPublished);
}

export async function getInstructor(slug: string): Promise<Instructor | undefined> {
  return getSection("instructors").instructors.find((instructor) => instructor.slug === slug && isPublished(instructor));
}

export async function getInstructorsForProgram(program: Program): Promise<Instructor[]> {
  const all = await getInstructors();
  return program.instructorIds
    .map((id) => all.find((instructor) => instructor.id === id))
    .filter((instructor): instructor is Instructor => Boolean(instructor));
}

// ── Booking: course dates ───────────────────────────────────────────────────

export interface SessionWithProgram extends CourseSession {
  program: Program;
}

/** Future sessions of published programs, soonest first. */
export async function getUpcomingSessions(limit?: number): Promise<SessionWithProgram[]> {
  const published = await getPrograms();
  const from = today();
  const upcoming = getSection("booking")
    .sessions.filter((session) => session.startDate >= from && session.registration !== "closed")
    .map((session) => {
      const program = published.find((candidate) => candidate.id === session.programId);
      return program ? { ...session, program } : null;
    })
    .filter((session): session is SessionWithProgram => session !== null)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  return limit ? upcoming.slice(0, limit) : upcoming;
}

/** Timetable rows for the session list on the Booking page. */
export async function getSessionRows() {
  const allInstructors = await getInstructors();
  return (await getUpcomingSessions()).map(({ program, ...session }) => ({
    ...session,
    program: {
      slug: program.slug,
      title: program.title,
      durationLabel:
        program.duration.weeks > 1
          ? `${program.duration.weeks} weeks`
          : `${program.duration.weeks * program.duration.hoursPerWeek} hours`,
      instructors: program.instructorIds
        .map((id) => allInstructors.find((instructor) => instructor.id === id)?.fullName)
        .filter((name): name is string => Boolean(name)),
      fee: program.fee,
    },
  }));
}

/** Programs with their open dates, for the booking and enquiry forms' dropdowns. */
export async function getFormPrograms() {
  const upcoming = await getUpcomingSessions();
  const dateLabel = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return (await getPrograms()).map((program) => ({
    slug: program.slug,
    title: program.title,
    sessions: upcoming
      .filter((session) => session.programId === program.id && session.registration !== "full")
      .map((session) => ({
        id: session.id,
        label: `${dateLabel.format(new Date(session.startDate))}, ${session.days} ${session.time}`,
      })),
  }));
}

// ── Stories and FAQs ──────────────────────────────────────────

/** Only stories with consent on file are ever returned. */
export async function getTestimonials(): Promise<Testimonial[]> {
  return getSection("home").testimonials.filter((testimonial) => testimonial.consentOnFile);
}

export async function getFaqs(topic?: Faq["topic"]): Promise<Faq[]> {
  const all = getSection("home").faqs;
  return topic ? all.filter((faq) => faq.topic === topic) : all;
}

// ── Card-ready summaries ────────────────────────────────────────────────────

/** Everything a program card or the directory filters need, as plain data. */
export interface ProgramSummary {
  id: string;
  /** Where the card links to. */
  href: string;
  title: string;
  summary: string;
  thumbnail: Program["thumbnail"];
  level: Program["level"];
  weeks: number;
  hours: number;
  category: { id: string; slug: string; name: string };
  instructors: { slug: string; name: string }[];
  labels: ProgramLabel[];
  featured: boolean;
  demo: boolean;
}

export async function getProgramSummaries(source?: Program[]): Promise<ProgramSummary[]> {
  const list = source ?? (await getPrograms());
  const [allCategories, allInstructors] = await Promise.all([getCategories(), getInstructors()]);

  return Promise.all(
    list.map(async (program) => {
      const category = allCategories.find((candidate) => candidate.id === program.categoryId);
      const moduleHours = program.modules.reduce((sum, module) => sum + (module.hours ?? 0), 0);
      return {
        id: program.id,
        href: await getProgramHref(program),
        title: program.title,
        summary: program.summary,
        thumbnail: program.thumbnail,
        level: program.level,
        weeks: program.duration.weeks,
        hours: moduleHours || program.duration.weeks * program.duration.hoursPerWeek,
        category: {
          id: category?.id ?? program.categoryId,
          slug: category?.slug ?? program.categoryId,
          name: category?.name ?? "",
        },
        instructors: program.instructorIds
          .map((id) => allInstructors.find((instructor) => instructor.id === id))
          .filter((instructor): instructor is Instructor => Boolean(instructor))
          .map((instructor) => ({ slug: instructor.slug, name: instructor.fullName })),
        labels: getProgramLabels(program),
        featured: program.featured,
        demo: Boolean(program.demo),
      };
    }),
  );
}

// ── Page copy and academy details ───────────────────────────────────────────

export async function getHome() {
  return getSection("home").content;
}

export async function getAbout() {
  return getSection("about").content;
}

export async function getKids() {
  return getSection("kids").content;
}

export async function getCampus(): Promise<{ content: Sections["campus"]["content"]; gallery: GalleryImage[] }> {
  return getSection("campus");
}

/** Headings and intro copy for a section's own page. */
export async function getPageText<K extends "programs" | "instructors" | "booking" | "contact">(
  key: K,
): Promise<Sections[K]["page"]> {
  return getSection(key).page as Sections[K]["page"];
}

/** Contact details, with anything left blank in the admin returned as null so the site hides it. */
export async function getContact(): Promise<SiteConfig["contact"]> {
  const { email, phone, address, openingHours, mapEmbedUrl } = getSection("contact").details;
  const lines = address.map((line) => line.trim()).filter(Boolean);
  const hours = openingHours.filter((entry) => entry.days.trim() && entry.hours.trim());
  return {
    email: email.trim() || null,
    phone: phone.trim() || null,
    address: lines.length > 0 ? lines : null,
    openingHours: hours.length > 0 ? hours : null,
    mapEmbedUrl: mapEmbedUrl.trim() || null,
  };
}

/** Social profile URLs that have been filled in. */
export async function getSocial(): Promise<SiteConfig["social"]> {
  return Object.fromEntries(Object.entries(getSection("contact").social).filter(([, url]) => url.trim()));
}
