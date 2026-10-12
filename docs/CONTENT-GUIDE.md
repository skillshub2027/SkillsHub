# Content guide

> **Most editing now happens in the admin** (`/admin`, see [ADMIN.md](ADMIN.md)). This guide describes the content
> *files*, which hold the starting content and are what developers change. Once a section has been saved in the admin,
> its files here no longer affect the site until that section is reset.

How to update what the website says. All content is in `src/content`. Each file is a list of entries in plain
TypeScript; your editor will underline a missing or mistyped field, and `npm run typecheck` confirms everything is valid.

After editing, run `npm run dev` and look at the page, then deploy as usual.

## The `demo` flag

Sample entries carry `demo: true`. It makes the site show a "Demo" or "Sample date" label and keeps the entry out of
search-engine structured data. **When you replace a sample with real information, delete the `demo: true` line.**

## Add or edit a program

File: `src/content/programs.ts`. Copy an existing entry and change it.

| Field | Notes |
| --- | --- |
| `id` | Unique and permanent, e.g. `"p-excel-basics"`. Sessions and testimonials refer to it. |
| `slug` | The URL: `/programs/<slug>`. Lowercase words joined by hyphens. |
| `title`, `summary` | `summary` is the one line shown on cards. Say what the learner will be able to do. |
| `categoryId` | The `id` of a category in `categories.ts`. |
| `description` | Overview paragraphs. |
| `thumbnail`, `cover` | `img("programs/your-photo.jpg", "Alt text describing the photo")`. See Photos below. |
| `level` | `"beginner"`, `"intermediate"`, `"advanced"` or `"all-levels"`. |
| `duration` | `{ weeks, hoursPerWeek }`. |
| `outcomes`, `prerequisites`, `methodology` | Lists of short sentences. |
| `audience` | Who it is for: three or four `{ title, description }` entries. |
| `modules` | Each has `title`, optional `hours`, optional `summary`, and `topics`. Shown as the curriculum accordion. |
| `finalProject` | Optional `{ title, description }`. |
| `instructorIds` | The `id`s of who teaches it. This is the only place the link is stored. |
| `fee` | `{ amount: 450, currency: "USD", note: "..." }`, or `null` to show "Fees on request". |
| `certificate` | `{ title, requirements }`, or `null` if the program awards none. |
| `syllabusAvailable` | `true` only if a syllabus can really be sent. It adds a "Request the syllabus" button. |
| `faqs` | Program-specific questions and answers. |
| `featured` | `true` shows the "Featured" label and puts the program on the homepage (first three). |
| `launchedOn` | Date first offered. The "New" label shows for 120 days after it. |
| `availability` | `"open"`, or `"coming-soon"` for the "Upcoming" label and a register-interest flow. |
| `status` | `"published"` to show it; `"draft"` or `"archived"` to hide it. |

Labels (Featured, New, Upcoming) are worked out from these fields. They cannot be set by hand.

## Add or edit an instructor

File: `src/content/instructors.ts`.

| Field | Notes |
| --- | --- |
| `id`, `slug` | As for programs. The profile URL is `/instructors/<slug>`. |
| `fullName`, `title`, `specialty` | Shown on cards and the profile. |
| `portrait` | `img("instructors/name.jpg", "Portrait of Full Name")`. A 4:5 portrait, at least 1000px wide, works best. |
| `intro` | 40 to 50 words for cards and the top of the profile. |
| `biography` | Paragraphs. |
| `expertise`, `qualifications` | Lists. Include only what the instructor has confirmed. |
| `experience` | `{ role, organisation, period }` entries. |
| `teachingPhilosophy` | Optional quote in their own words. |
| `social` | Optional `linkedin`, `website`, `x` URLs. |
| `status` | `"published"` to show the profile. |

To assign an instructor to a program, add their `id` to that program's `instructorIds`. The profile page, the program
page, the cards and the directory filters all update from that.

## Add course dates

File: `src/content/sessions.ts`. One entry per start date:

```ts
{
  id: "s-excel-2027-02",
  programId: "p-excel-basics",
  startDate: "2027-02-08",       // YYYY-MM-DD
  endDate: "2027-03-19",
  days: "Mon & Wed",
  time: "18:00–20:00",
  location: "Room 2",            // optional
  capacity: 16,                  // optional
  registration: "open",          // "open" | "waitlist" | "full" | "closed"
}
```

Sessions disappear from the site once their start date passes (pages refresh daily). If a program has no future
session, its page shows a register-interest panel instead of an empty table.

## Categories

File: `src/content/categories.ts`. Each has `id`, `slug`, `name`, `description`, `image` and `order`. Categories with no
published programs are hidden automatically.

## Student stories

File: `src/content/testimonials.ts`. Add real stories only, and set `consentOnFile: true` once the student has agreed in
writing to their name, words and photo being used. Entries without it are never shown.

With no stories on file, the homepage section is hidden on the live site.

## FAQs

File: `src/content/faqs.ts`. The `topic` decides where a question appears: `admissions` on program pages,
`certificates` on the certificates page, `corporate` on the corporate page. The homepage shows the first six.

## Academy details

File: `src/content/site.ts`.

- `contact`: email, phone, address, opening hours and map. Anything left as `null` is not shown.
- `social`: add full profile URLs; only those appear in the footer.
- `services`: set `corporateTraining` or `certificates` to `false` to remove those pages and links.
- `certificate`: the wording on the certificate specimen.
- `contentMode`: `"demo"` or `"live"`. See the launch checklist.

## Photos

1. Put the file in `public/images/<folder>/`. JPEG, 1600 to 2000px on the long side, is plenty.
2. Reference it with `img("folder/file.jpg", "A sentence describing what is in the photo")`.

The second argument is the alt text read out to people using screen readers. Describe what the photo shows.

Stock photos currently in use are catalogued in `src/content/media.json`, which also feeds the `/credits` page. When you
remove a stock photo from the site, remove its entry there too. Three of them are under a Creative Commons Attribution
licence and must stay credited on `/credits` for as long as they are used.

## Page copy

- Homepage: `src/content/pages/home.ts`
- About: `src/content/pages/about.ts`
- Privacy and Terms: `src/content/pages/legal.ts`
- Buttons, labels and form messages: `src/i18n/en.ts`
- Menu: `src/content/navigation.ts`

## Moving to a CMS later

Pages read content only through `src/lib/content.ts`. To connect a CMS or database, rewrite the functions in that file
to fetch from it and return the same shapes defined in `src/content/types.ts`. No page or component needs to change.
