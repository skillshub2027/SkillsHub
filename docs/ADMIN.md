# The admin

The content of the website is edited at **`/admin`** (on the live site: https://skills-hub-academy.com/admin).

## Signing in

There is one shared password, set on the server as `ADMIN_PASSWORD`. Sessions last seven days; **Sign out** is at the
bottom of the sidebar. Five wrong attempts from one address lock sign-in for fifteen minutes.

To change the password, edit `ADMIN_PASSWORD` in `/var/www/skills-hub/.env` on the server and run
`docker compose up -d` in that folder. Changing it signs everyone out.

## The sections

They mirror the website's menu. Each holds all the text, lists and photos for that part of the site.

| Section | What you edit there |
| --- | --- |
| **Home** | Hero headline, photos and the two floating cards, "Why Skills Hub" reasons, subject-areas heading, learning-experience cards, testimonials, call-to-action panel, FAQs |
| **About Us** | Hero, who we are, mission, vision, values, educational philosophy, learning methodology, community |
| **Programs** | Programs page text, categories, every program (overview, curriculum, fee, certificate, FAQs, photos…) |
| **Kids Coding** | Everything on the Coding for Kids page: headline, the animated code blocks, projects, how a class works, skills, questions from parents |
| **Instructors** | Instructors page text, every instructor profile and portrait |
| **Campus** | The page about the place: introduction, facilities (with an icon each), photo gallery, "visit us" panel |
| **Booking** | Every course start date, and the Booking page text and steps |
| **Contact** | Contact details (email, phone, address, hours, map), contact page text, social media links |

Each thing has one home, so nothing needs editing twice:

- **Start dates and booking** are only under Booking. Program pages describe the program and link to Booking.
- **A program's fee** is set on the program (Programs) and shown on the Booking page.
- **Instructors** appear on the Instructors page and on the programs they teach. Assign them inside the program.
- **The place** is described on Campus. Its address and opening hours come from Contact.
- **Coding for Kids** has its own page. It is also a program (so it can have start dates); its card in the catalogue
  links to the Kids page.
- The call-to-action panel edited under Home also closes several other pages, and the contact details also fill the footer.

## How editing works

- Pick a section, then a part of it from the list on the left.
- Change what you need. **Nothing is published until you press "Save changes"**; the site shows the new content
  immediately after.
- If something is missing or invalid (an empty title, two programs with the same web address name, a missing photo),
  the save is refused and the problems are listed. Nothing is half-saved.
- Leaving a page with unsaved changes asks for confirmation.

**Photos:** open the photo field and choose **Replace photo**. JPEG, PNG and WebP up to 12 MB are accepted. The site
keeps a cleaned copy: turned upright, resized, and stripped of location and camera data. Fill in "Description of the
photo"; it is read aloud to people using screen readers.

**Lists** (programs, instructors, start dates, FAQs, gallery photos…): click an entry to open it, use the arrows to
reorder, the bin to delete, and "Add …" at the bottom for a new one.

**Visibility:** programs and instructors have a Visibility setting. Draft and Archived entries stay in the admin but are
hidden from the site.

**Sample content:** entries flagged "This is sample content" show a "Demo" label on the site. Untick it when an entry
describes something real.

**Reset:** at the bottom of each edited section, "Reset this section" discards its saved edits and restores the content
the site launched with.

## Where the content lives

| What | Where |
| --- | --- |
| Saved content | `data/content.json` (on the server: `/var/www/skills-hub/data/content.json`) |
| Previous version | `data/content.previous.json`, overwritten on every save |
| Uploaded photos | `data/uploads/`, served at `/media/<file>` |

The `data` folder is mounted into the container, so it survives rebuilds and redeploys. **Back it up**: copying that
one folder is a complete backup of everything edited in the admin.

A section that has never been saved shows its starting content from `src/content/`. After its first save, the saved
version is used. If the site later gains a new editable field, saved sections pick up that field's starting value
automatically.

## Not editable in the admin

These are set in code (`src/content/site.ts`, `src/i18n/en.ts`, `src/content/pages/legal.ts`) and need a redeploy:

- The demo/live switch, and whether corporate training and certificates are offered
- Certificate wording
- Menu labels, button labels and form messages
- The Corporate Training, Certificates, Privacy and Terms pages

## For developers

- Each section is described once in `src/admin/specs.ts`. That description drives both the form
  (`src/admin/SectionEditor.tsx`) and the server-side checking (`conform` in `src/admin/fields.ts`), so they cannot drift.
- To make something new editable: add it to the section's type and defaults in `src/content/sections.ts`, describe it in
  `specs.ts`, and read it through `src/lib/content.ts`.
- Endpoints: `PUT`/`DELETE /api/admin/content/<section>`, `POST /api/admin/upload`. Both require the session cookie and
  a same-origin request. `src/proxy.ts` turns away signed-out requests to `/admin` before anything renders.
- Public pages are rendered per request (`dynamic = "force-dynamic"` in the root layout) so edits show at once.
