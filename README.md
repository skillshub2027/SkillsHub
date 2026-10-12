# Skills Hub Academy website

The public website for Skills Hub Academy, an on-site academy: programs, coding for kids, instructors, the campus,
booking and corporate training. All teaching is in person; the site offers no online classes.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Motion.

> **This build contains demonstration content.** Programs, instructors, dates, FAQs and photos are samples that show the
> design. The site labels them, hides itself from search engines, and lists what to replace in
> [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md).

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

## Configure it

Copy `.env.example` to `.env.local`. Every value is optional; a feature without its value switches itself off.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, share images. Set to the live domain in production. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp buttons. Digits only, country code first. Empty hides them all. |
| `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL` | Delivering enquiries by email through [Resend](https://resend.com). All three are required together. `LEADS_FROM_EMAIL` must be on a domain verified in Resend. |
| `ADMIN_PASSWORD`, `ADMIN_SECRET` | The content admin at `/admin`. Without a password (8+ characters) the admin is off. |
| `DATA_DIR` | Where admin edits and uploaded photos are stored. Default `./data`. |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | Posting each enquiry as JSON to a CRM, automation tool or spreadsheet webhook. |

### How enquiries work

All forms post to `src/app/api/inquiry/route.ts`, which validates the data again on the server and then delivers it by
email, webhook, or both.

- If **no** delivery channel is configured, the form tells the visitor the enquiry was **not** sent. Nothing is stored.
- If delivery fails, the visitor is told so. A success message appears only when a channel accepted the enquiry.
- Spam protection: a hidden honeypot field, a minimum fill time, a same-origin check and a rate limit of 5 enquiries per
  10 minutes per IP address. The rate limit is held in memory, which suits a single server; on serverless hosting add the
  host's own rate limiting (see the note in `src/lib/rate-limit.ts`).

## Update the content

**Day to day, edit the site in the admin at `/admin`** — see [docs/ADMIN.md](docs/ADMIN.md). It covers every menu
section (Home, About Us, Programs, Kids Coding, Instructors, Campus, Booking, Contact), including replacing
photos, and needs no redeploy. Set `ADMIN_PASSWORD` to switch it on.

The files below hold the *starting* content. A section stops reading them once it has been saved in the admin.

Everything editable lives in `src/content`. Start with **[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)**, which walks
through adding a program, an instructor, a session, an event, a testimonial and photos.

| File | Holds |
| --- | --- |
| `src/content/site.ts` | Academy name, contact details, social links, certificate wording, demo/live switch |
| `src/content/programs.ts` | Programs |
| `src/content/instructors.ts` | Instructors |
| `src/content/sessions.ts` | Course start dates (shown on the Booking page) |
| `src/content/categories.ts` | Program categories |
| `src/content/testimonials.ts` | Student stories (empty until real ones exist) |
| `src/content/gallery.ts` | Campus gallery photos |
| `src/content/faqs.ts` | General FAQs |
| `src/content/pages/*.ts` | Copy for the homepage, About, Kids Coding, Campus and legal pages |
| `src/content/sections.ts` | How the files above group into the admin's sections, plus page text for the rest |
| `src/content/navigation.ts` | Menu items |
| `src/i18n/en.ts` | Button labels, form text, messages |

## How the project is organised

```
src/
  app/            Routes (one folder per page), API route, sitemap, robots, global CSS
  components/
    layout/       Header, footer, logo
    ui/           Button, Photo, Accordion, Tag, Reveal, SectionHead
    home/         Homepage sections
    programs/     Program card, directory (search and filters), session timetable
    instructors/  Instructor card and directory
    forms/        Enquiry form and fields
    shared/       Page hero, gallery, certificate specimen, FAQs, contact details
  content/        All editable content and its types (types.ts)
  lib/            content.ts (the data-access layer), formatting, SEO, enquiry validation
  i18n/           Language config and interface wording
public/
  brand/          Logo files cut from the supplied PDF
  images/         Photography
docs/             Guides
```

Pages never import content files directly. They call the functions in `src/lib/content.ts`, so a CMS or database can
replace the files later by rewriting that one module.

## Design system

Tokens are defined in `src/app/globals.css`.

- **Colour**: the logo's azure `#0E77EA` leads. Dark surfaces are that blue taken down to near-black (`#060E1C`) with
  soft azure light sources; light surfaces are white and a faint blue mist (`#F3F7FD`). A deeper azure (`#0A5FC2`) is
  used for buttons and links on light backgrounds so text meets WCAG AA contrast.
- **Type**: Outfit for headlines (it shares the round geometry of the logo's wordmark) and Plus Jakarta Sans for reading.
- **Shape**: large radii throughout (cards 24px, feature panels 40px), pill buttons with an arrow disc, and the ring that
  ends each circuit trace in the logo as the list marker.
- **Signature**: the logo's circuit traces, grown into an animated backdrop (`src/components/ui/TraceField.tsx`). Lines
  draw themselves, end in ring nodes and carry pulses of light across every dark section.
- **Motion** lives in one file, `src/components/ui/motion.tsx`: headline words rising from a mask, a paragraph that
  lights up as it is scrolled, parallax, staggered card reveals, stacking cards, a pointer-following spotlight, magnetic
  buttons, a tilting certificate, count-up numbers, a reading-progress bar and page transitions. The header floats, hides
  while you scroll down and returns when you scroll up. All of it stands still for visitors who prefer reduced motion.

The logo is used as supplied. `public/brand` holds the horizontal and stacked lockups in colour and white, plus the
shield alone; they were extracted from `SKILLSHUB LOGO.pdf` with the background removed and nothing redrawn.

## Other files in this folder

`main.py`, `.venv/` and `.idea/` are left over from the original PyCharm project. The website does not use them; they
were left untouched and can be deleted.

## Further reading

- [docs/ADMIN.md](docs/ADMIN.md): using the admin to edit content and photos
- [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md): updating programs, faculty and everything else
- [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md): what is still needed before going live
- [docs/LOCALIZATION.md](docs/LOCALIZATION.md): adding Arabic and right-to-left support

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): where the site is hosted and how to deploy an update
