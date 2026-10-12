/**
 * What can be edited in each admin section.
 *
 * To make a new piece of content editable: add it to the section's type and
 * defaults in `src/content/sections.ts`, then describe it here. The form and
 * the server-side checking both follow from this file.
 */
import { facilityIcons } from "@/content/pages/campus";
import type { SectionKey } from "@/content/sections";
import type { Field, Option, Panel } from "./fields";

const text = (key: string, label: string, extra: { required?: boolean; help?: string; placeholder?: string } = {}): Field => ({ type: "text", key, label, ...extra });
const long = (key: string, label: string, extra: { required?: boolean; help?: string } = {}): Field => ({ type: "textarea", key, label, ...extra });
const image = (key: string, label: string, help?: string): Field => ({ type: "image", key, label, help });
const demo: Field = {
  type: "boolean",
  key: "demo",
  label: "This is sample content",
  help: "Sample entries are labelled “Demo” on the site. Untick once the details are real.",
};

const levels: Option[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "all-levels", label: "All levels" },
];
const statuses: Option[] = [
  { value: "published", label: "Published (visible on the site)" },
  { value: "draft", label: "Draft (hidden)" },
  { value: "archived", label: "Archived (hidden)" },
];

const titleAndLead: Field[] = [text("title", "Heading", { required: true }), long("lead", "Introduction")];
const paragraphs = (label = "Paragraphs"): Field => ({ type: "strings", key: "paragraphs", label, itemLabel: "paragraph", long: true });
const titledItems = (key: string, label: string, itemName: string, bodyKey = "text"): Field => ({
  type: "list",
  key,
  label,
  itemName,
  titleKey: "title",
  fields: [text("title", "Title", { required: true }), long(bodyKey, "Text")],
});
const questions = (key: string, label: string): Field => ({
  type: "list",
  key,
  label,
  itemName: "Question",
  titleKey: "question",
  fields: [text("question", "Question", { required: true }), long("answer", "Answer", { required: true })],
});

// ── Home ────────────────────────────────────────────────────────────────────

const home: Panel[] = [
  {
    label: "Hero",
    path: ["content", "hero"],
    field: {
      type: "group",
      key: "hero",
      label: "Hero",
      fields: [
        text("headlineStart", "Headline, first line", { required: true }),
        text("headlineAccent", "Headline, second line (shown in blue)", { required: true }),
        long("lead", "Supporting sentence"),
        image("main", "Main photo", "The large portrait photo."),
        image("detail", "Second photo", "The smaller, tilted photo."),
        {
          type: "group",
          key: "badgeOne",
          label: "First floating card",
          help: "Leave the main line empty to hide the card.",
          fields: [text("label", "Small line"), text("value", "Main line")],
        },
        {
          type: "group",
          key: "badgeTwo",
          label: "Second floating card",
          help: "Leave the main line empty to hide the card.",
          fields: [text("label", "Small line"), text("value", "Main line")],
        },
      ],
    },
  },
  {
    label: "Why Skills Hub",
    path: ["content", "why"],
    field: {
      type: "group",
      key: "why",
      label: "Why Skills Hub",
      fields: [...titleAndLead, image("image", "Photo"), titledItems("reasons", "Reasons", "Reason")],
    },
  },
  {
    label: "Subject areas heading",
    path: ["content", "categories"],
    field: { type: "group", key: "categories", label: "Subject areas heading", help: "The tiles themselves come from Programs › Categories.", fields: titleAndLead },
  },
  {
    label: "Learning experience",
    path: ["content", "experience"],
    field: {
      type: "group",
      key: "experience",
      label: "Learning experience",
      fields: [
        ...titleAndLead,
        {
          type: "list",
          key: "rows",
          label: "Cards",
          itemName: "Card",
          titleKey: "facets",
          fields: [image("large", "Large photo"), image("small", "Small photo"), titledItems("facets", "Points on this card", "Point")],
        },
      ],
    },
  },
  {
    label: "Student stories",
    path: ["content", "stories"],
    field: { type: "group", key: "stories", label: "Student stories heading", fields: titleAndLead },
  },
  {
    label: "Testimonials",
    path: ["testimonials"],
    field: {
      type: "list",
      key: "testimonials",
      label: "Testimonials",
      help: "Real student stories only. A story appears on the site only when “Consent on file” is ticked.",
      itemName: "Testimonial",
      titleKey: "studentName",
      unique: ["id"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "t" },
        text("studentName", "Student name", { required: true }),
        { type: "select", key: "programId", label: "Program completed", ref: "programs" },
        long("quote", "Their words", { required: true }),
        text("achievement", "Project or achievement"),
        { type: "url", key: "videoUrl", label: "Video link" },
        { type: "image", key: "photo", label: "Photo", optional: true },
        { type: "boolean", key: "consentOnFile", label: "Consent on file", help: "The student has agreed in writing to their name, words and photo being published." },
      ],
    },
  },
  {
    label: "Call to action",
    path: ["content", "admissions"],
    field: { type: "group", key: "admissions", label: "Call to action", help: "The blue panel. Also used at the foot of other pages.", fields: titleAndLead },
  },
  {
    label: "FAQ heading",
    path: ["content", "faq"],
    field: { type: "group", key: "faq", label: "FAQ heading", fields: titleAndLead },
  },
  {
    label: "FAQs",
    path: ["faqs"],
    field: {
      type: "list",
      key: "faqs",
      label: "Questions and answers",
      help: "The homepage shows the first six. Certificate and corporate questions also appear on those pages.",
      itemName: "Question",
      titleKey: "question",
      unique: ["id"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "f" },
        text("question", "Question", { required: true }),
        long("answer", "Answer", { required: true }),
        {
          type: "select",
          key: "topic",
          label: "Topic",
          options: [
            { value: "admissions", label: "Admissions" },
            { value: "learning", label: "Learning" },
            { value: "certificates", label: "Certificates" },
            { value: "corporate", label: "Corporate training" },
          ],
        },
        { ...demo, label: "This answer is a draft", help: "Draft answers are flagged on the site as still to be confirmed." },
      ],
    },
  },
];

// ── About Us ────────────────────────────────────────────────────────────────

const aboutBlock = (key: string, label: string): Panel => ({
  label,
  path: ["content", key],
  field: { type: "group", key, label, fields: [text("title", "Heading", { required: true }), paragraphs(), image("image", "Photo")] },
});

const about: Panel[] = [
  {
    label: "Hero",
    path: ["content", "hero"],
    field: { type: "group", key: "hero", label: "Hero", fields: [...titleAndLead, image("image", "Photo")] },
  },
  aboutBlock("who", "Who we are"),
  {
    label: "Mission",
    path: ["content", "mission"],
    field: { type: "group", key: "mission", label: "Mission", fields: [text("title", "Label", { required: true }), long("text", "Statement", { required: true })] },
  },
  {
    label: "Vision",
    path: ["content", "vision"],
    field: { type: "group", key: "vision", label: "Vision", fields: [text("title", "Label", { required: true }), long("text", "Statement", { required: true })] },
  },
  {
    label: "Values",
    path: ["content", "values"],
    field: { type: "group", key: "values", label: "Values", fields: [text("title", "Heading", { required: true }), titledItems("items", "Values", "Value")] },
  },
  aboutBlock("philosophy", "Educational philosophy"),
  {
    label: "Learning methodology",
    path: ["content", "methodology"],
    field: { type: "group", key: "methodology", label: "Learning methodology", fields: [...titleAndLead, titledItems("steps", "Steps", "Step")] },
  },
  aboutBlock("community", "Community and growth"),
];

// ── Programs ────────────────────────────────────────────────────────────────

const programs: Panel[] = [
  {
    label: "Page text",
    path: ["page"],
    field: {
      type: "group",
      key: "page",
      label: "Programs page text",
      fields: [...titleAndLead, text("ctaTitle", "Closing panel heading"), long("ctaLead", "Closing panel text")],
    },
  },
  {
    label: "Categories",
    path: ["categories"],
    field: {
      type: "list",
      key: "categories",
      label: "Categories",
      help: "Subject areas. A category with no published programs is hidden on the site.",
      itemName: "Category",
      titleKey: "name",
      unique: ["id", "slug"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "c" },
        text("name", "Name", { required: true }),
        { type: "slug", key: "slug", label: "Web address name", help: "Used in links, e.g. /programs?category=this-name" },
        long("description", "One-sentence description"),
        image("image", "Photo"),
        { type: "number", key: "order", label: "Position", help: "Lower numbers are listed first." },
        demo,
      ],
    },
  },
  {
    label: "Programs",
    path: ["programs"],
    field: {
      type: "list",
      key: "programs",
      label: "Programs",
      help: "What each program is and teaches. Start dates and booking are under Booking; the fee set here is shown there.",
      itemName: "Program",
      titleKey: "title",
      unique: ["id", "slug"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "p" },
        text("title", "Title", { required: true }),
        { type: "slug", key: "slug", label: "Web address name", help: "The page lives at /programs/this-name. Changing it changes the link." },
        { type: "select", key: "status", label: "Visibility", options: statuses },
        { type: "select", key: "categoryId", label: "Category", ref: "categories" },
        long("summary", "One-line summary", { required: true, help: "Shown on cards: what the learner will be able to do." }),
        { type: "strings", key: "description", label: "Overview paragraphs", itemLabel: "paragraph", long: true },
        image("thumbnail", "Card photo"),
        image("cover", "Page photo"),
        { type: "select", key: "level", label: "Level", options: levels },
        {
          type: "group",
          key: "duration",
          label: "Duration",
          fields: [
            { type: "number", key: "weeks", label: "Weeks", min: 1 },
            { type: "number", key: "hoursPerWeek", label: "Hours per week", min: 1 },
          ],
        },
        { type: "multi", key: "instructorIds", label: "Instructors", ref: "instructors" },
        { type: "strings", key: "outcomes", label: "What you will learn", itemLabel: "outcome" },
        {
          type: "list",
          key: "audience",
          label: "Who it is for",
          itemName: "Audience",
          titleKey: "title",
          fields: [text("title", "Who", { required: true }), long("description", "Why it suits them")],
        },
        { type: "strings", key: "prerequisites", label: "Before you start", itemLabel: "requirement" },
        {
          type: "list",
          key: "modules",
          label: "Curriculum modules",
          itemName: "Module",
          titleKey: "title",
          fields: [
            text("title", "Module title", { required: true }),
            { type: "number", key: "hours", label: "Guided hours" },
            long("summary", "Summary"),
            { type: "strings", key: "topics", label: "Topics", itemLabel: "topic" },
          ],
        },
        {
          type: "optional",
          key: "finalProject",
          label: "Final project",
          onLabel: "This program has a final project",
          fields: [text("title", "Project title", { required: true }), long("description", "Description")],
        },
        { type: "strings", key: "methodology", label: "How you will learn", itemLabel: "point", long: true },
        {
          type: "optional",
          key: "fee",
          label: "Tuition",
          onLabel: "Publish the fee (otherwise the Booking page says “Fees on request”)",
          fields: [
            { type: "number", key: "amount", label: "Amount" },
            text("currency", "Currency code", { required: true, placeholder: "USD", help: "Three letters, e.g. USD, EUR." }),
            text("note", "Note", { placeholder: "Includes course materials" }),
          ],
        },
        {
          type: "optional",
          key: "certificate",
          label: "Certificate",
          onLabel: "This program awards a certificate",
          fields: [
            text("title", "Certificate name", { required: true }),
            { type: "strings", key: "requirements", label: "Requirements to earn it", itemLabel: "requirement" },
          ],
        },
        { type: "boolean", key: "syllabusAvailable", label: "A syllabus can be sent on request" },
        questions("faqs", "Questions about this program"),
        { type: "boolean", key: "featured", label: "Featured", help: "Shows the “Featured” label and lists the program first." },
        { type: "date", key: "launchedOn", label: "First offered on", required: true, help: "The “New” label shows for 120 days after this date." },
        {
          type: "select",
          key: "availability",
          label: "Availability",
          options: [
            { value: "open", label: "Open" },
            { value: "coming-soon", label: "Coming soon (shows “Upcoming”)" },
          ],
        },
        demo,
      ],
    },
  },
];

// ── Kids Coding ─────────────────────────────────────────────────────────────

const kids: Panel[] = [
  {
    label: "Page content",
    path: ["content"],
    field: {
      type: "group",
      key: "content",
      label: "Kids Coding page",
      help: "The page for the kids program. Its start dates are added under Booking, against the “Coding for Kids” program.",
      fields: [
        text("headlineStart", "Headline, first line", { required: true }),
        text("headlineAccent", "Headline, second line (shown in yellow)", { required: true }),
        long("lead", "Supporting sentence"),
        { type: "strings", key: "blocks", label: "Code blocks in the animation", itemLabel: "block" },
        image("image", "Picture", "Shown beside “How a class works”. Replace the illustration with a real photo when you have one."),
        text("programSlug", "Program this page books", { required: true, help: "The web address name of the kids program, from Programs. Its card links here." }),
        text("exploreTitle", "“What they will make” heading", { required: true }),
        long("exploreLead", "“What they will make” introduction"),
        titledItems("explore", "What they will make", "Project"),
        text("classTitle", "“How a class works” heading", { required: true }),
        { type: "strings", key: "classPoints", label: "How a class works", itemLabel: "point" },
        text("skillsTitle", "“What they take home” heading", { required: true }),
        long("skillsLead", "“What they take home” introduction"),
        titledItems("skills", "What they take home", "Skill"),
        text("parentsTitle", "“For parents” heading", { required: true }),
        questions("parents", "Questions from parents"),
        text("ctaTitle", "Closing panel heading", { required: true }),
        long("ctaLead", "Closing panel text"),
      ],
    },
  },
];

// ── Instructors ─────────────────────────────────────────────────────────────

const instructors: Panel[] = [
  {
    label: "Page text",
    path: ["page"],
    field: {
      type: "group",
      key: "page",
      label: "Instructors page text",
      fields: [...titleAndLead, text("ctaTitle", "Closing panel heading"), long("ctaLead", "Closing panel text")],
    },
  },
  {
    label: "Instructors",
    path: ["instructors"],
    field: {
      type: "list",
      key: "instructors",
      label: "Instructors",
      help: "To assign an instructor to a program, open the program under Programs and tick them there.",
      itemName: "Instructor",
      titleKey: "fullName",
      unique: ["id", "slug"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "i" },
        text("fullName", "Full name", { required: true }),
        { type: "slug", key: "slug", label: "Web address name", help: "The profile lives at /instructors/this-name." },
        { type: "select", key: "status", label: "Visibility", options: statuses },
        text("title", "Professional title", { required: true }),
        text("specialty", "Specialty", { required: true }),
        image("portrait", "Portrait", "A 4:5 portrait works best."),
        long("intro", "Short introduction", { required: true, help: "40 to 50 words." }),
        { type: "strings", key: "biography", label: "Biography paragraphs", itemLabel: "paragraph", long: true },
        { type: "strings", key: "expertise", label: "Areas of expertise", itemLabel: "area" },
        { type: "strings", key: "qualifications", label: "Qualifications", itemLabel: "qualification" },
        {
          type: "list",
          key: "experience",
          label: "Professional background",
          itemName: "Role",
          titleKey: "role",
          fields: [text("role", "Role", { required: true }), text("organisation", "Organisation"), text("period", "Period", { placeholder: "2019–2023" })],
        },
        long("teachingPhilosophy", "Teaching philosophy", { help: "In their own words. Leave empty to hide." }),
        {
          type: "group",
          key: "social",
          label: "Links",
          fields: [
            { type: "url", key: "linkedin", label: "LinkedIn" },
            { type: "url", key: "website", label: "Website" },
            { type: "url", key: "x", label: "X" },
          ],
        },
        demo,
      ],
    },
  },
];

// ── Campus ──────────────────────────────────────────────────────────────────

const iconLabels: Record<(typeof facilityIcons)[number], string> = {
  classroom: "Classroom",
  computer: "Computer",
  coffee: "Coffee cup",
  lounge: "Armchair",
  library: "Book",
  projects: "People",
  wifi: "Wi-Fi",
  accessible: "Door",
};

const campus: Panel[] = [
  {
    label: "Page text",
    path: ["content"],
    field: {
      type: "group",
      key: "content",
      label: "Campus page",
      help: "Describe the place as it really is. Add specifics (rooms, equipment) only when they are true.",
      fields: [
        ...titleAndLead,
        image("image", "Hero photo"),
        text("introTitle", "Introduction label", { required: true }),
        long("introText", "Introduction", { required: true, help: "Shown large; it lights up as visitors scroll." }),
        text("facilitiesTitle", "Facilities heading", { required: true }),
        {
          type: "list",
          key: "facilities",
          label: "Facilities",
          itemName: "Facility",
          titleKey: "title",
          fields: [
            text("title", "Name", { required: true }),
            long("text", "Description"),
            { type: "select", key: "icon", label: "Icon", options: facilityIcons.map((value) => ({ value, label: iconLabels[value] })) },
          ],
        },
        text("galleryTitle", "Gallery heading", { required: true }),
        text("visitTitle", "“Visit us” heading", { required: true }),
        long("visitText", "“Visit us” text", { help: "The address and opening hours beside it come from Contact." }),
      ],
    },
  },
  {
    label: "Gallery",
    path: ["gallery"],
    field: {
      type: "list",
      key: "gallery",
      label: "Photos of the academy",
      help: "Photos are cropped to fit a repeating mosaic; reorder them to change which appear large.",
      itemName: "Photo",
      titleKey: "caption",
      unique: ["id"],
      fields: [{ type: "id", key: "id", label: "ID", prefix: "g" }, image("image", "Photo"), text("caption", "Caption", { required: true })],
    },
  },
];

// ── Booking ─────────────────────────────────────────────────────────────────

const booking: Panel[] = [
  {
    label: "Start dates",
    path: ["sessions"],
    field: {
      type: "list",
      key: "sessions",
      label: "Start dates",
      help: "One entry per start date. Dates in the past drop off the site automatically. The fee shown comes from the program.",
      itemName: "Start date",
      titleKey: "startDate",
      unique: ["id"],
      fields: [
        { type: "id", key: "id", label: "ID", prefix: "s" },
        { type: "select", key: "programId", label: "Program", ref: "programs" },
        { type: "date", key: "startDate", label: "Start date", required: true },
        { type: "date", key: "endDate", label: "End date", required: true },
        text("days", "Days", { required: true, placeholder: "Mon & Wed" }),
        text("time", "Time", { required: true, placeholder: "18:00–20:00" }),
        text("location", "Room", { help: "Optional. Which room at the academy." }),
        { type: "number", key: "capacity", label: "Group size", help: "Leave at 0 to hide." },
        {
          type: "select",
          key: "registration",
          label: "Booking",
          options: [
            { value: "open", label: "Open" },
            { value: "waitlist", label: "Waitlist" },
            { value: "full", label: "Full" },
            { value: "closed", label: "Closed (hidden)" },
          ],
        },
        { ...demo, label: "This is a sample date" },
      ],
    },
  },
  {
    label: "Page text",
    path: ["page"],
    field: {
      type: "group",
      key: "page",
      label: "Booking page text",
      fields: [
        ...titleAndLead,
        text("stepsTitle", "“How booking works” heading", { required: true }),
        titledItems("steps", "Steps", "Step"),
        text("datesTitle", "Start dates heading", { required: true }),
        long("datesLead", "Start dates introduction"),
        text("formTitle", "Form heading", { required: true }),
        long("formLead", "Form introduction"),
        long("note", "Note under the form", { help: "How confirmation and payment work." }),
      ],
    },
  },
];

// ── Contact ─────────────────────────────────────────────────────────────────

const contact: Panel[] = [
  {
    label: "Contact details",
    path: ["details"],
    field: {
      type: "group",
      key: "details",
      label: "Contact details",
      help: "Anything left empty is hidden on the site. These also appear in the footer and on the Campus page.",
      fields: [
        text("email", "Email address", { placeholder: "admissions@example.com" }),
        text("phone", "Phone number", { placeholder: "+000 0000 0000" }),
        { type: "strings", key: "address", label: "Address", itemLabel: "address line" },
        {
          type: "list",
          key: "openingHours",
          label: "Opening hours",
          itemName: "Row",
          titleKey: "days",
          fields: [text("days", "Days", { required: true, placeholder: "Monday – Friday" }), text("hours", "Hours", { required: true, placeholder: "9:00 – 18:00" })],
        },
        { type: "url", key: "mapEmbedUrl", label: "Map embed address", help: "From Google Maps: Share › Embed a map › copy the address inside src=\"…\". Shown only when an address is set." },
      ],
    },
  },
  {
    label: "Page text",
    path: ["page"],
    field: {
      type: "group",
      key: "page",
      label: "Contact page text",
      fields: [
        text("headlineStart", "Headline, first line", { required: true }),
        text("headlineAccent", "Headline, second line (shown in blue)", { required: true }),
        long("lead", "Supporting sentence"),
        titledItems("steps", "“What happens next” steps", "Step"),
      ],
    },
  },
  {
    label: "Social media",
    path: ["social"],
    field: {
      type: "group",
      key: "social",
      label: "Social media links",
      help: "Full profile addresses. Only the ones you fill in appear in the footer.",
      fields: [
        { type: "url", key: "linkedin", label: "LinkedIn" },
        { type: "url", key: "instagram", label: "Instagram" },
        { type: "url", key: "facebook", label: "Facebook" },
        { type: "url", key: "youtube", label: "YouTube" },
        { type: "url", key: "x", label: "X" },
        { type: "url", key: "tiktok", label: "TikTok" },
      ],
    },
  },
];

export const specs: Record<SectionKey, Panel[]> = { home, about, programs, kids, instructors, campus, booking, contact };
