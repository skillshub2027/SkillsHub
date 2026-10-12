# Launch checklist

What must be supplied, confirmed or configured before this site goes live. Until then the site runs in demo mode: it
shows a preview notice, labels sample entries and tells search engines not to index it.

## 1. Replace demonstration content

- [ ] **Programs** (admin › Programs): all are invented samples. Replace with the approved catalogue.
- [ ] **Categories** (`src/content/categories.ts`): illustrative only. Set the academy's real subject areas.
- [ ] **Instructors** (`src/content/instructors.ts`): all six are fictional people with stock portraits. Replace with
      real faculty, using biographies and photos each person has approved.
- [ ] **Course dates** (`src/content/sessions.ts`): sample dates. Replace with confirmed sessions.
- [ ] **Fees**: every program currently shows "Fees on request". Add fees if they are to be published.
- [ ] **FAQ answers** (`src/content/faqs.ts`): drafts. Check each against actual policy (registration, attendance,
      certificates, refunds).
- [ ] **Homepage and About copy** (`src/content/pages/`): draft wording for review.
- [ ] **Student stories** (`src/content/testimonials.ts`): empty by design. Add only real, consented stories.
- [ ] **Photography**: photos not yet replaced in the admin are temporary stock, including the whole Campus gallery. Replace with photos of the academy, its classes and people.
      Stock portraits must not remain attached to real instructors' names.

## 2. Confirm facts the site currently assumes

- [ ] **Corporate training is offered.** If not, set `services.corporateTraining: false` in `src/content/site.ts`.
- [ ] **Completion certificates are issued**, on the terms described on `/certificates`. If not, set
      `services.certificates: false`. The site makes no accreditation, recognition or affiliation claims; add any only
      with evidence.
- [ ] **Certificate wording and signatories** (`site.certificate`).
- [ ] **Coding for Kids**: the page and program are drafts. Confirm ages, what the course covers and group sizes.
- [ ] **Campus**: the facilities listed (classrooms, equipment, coffee corner, lounge) match the real space.

## 3. Add academy details (`src/content/site.ts`)

- [ ] Email, phone, address, opening hours. Each is hidden until set.
- [ ] Map embed URL, once the address is verified.
- [ ] Social media profile URLs.

## 4. Configure services (`.env.local` or the host's environment settings)

- [ ] `NEXT_PUBLIC_SITE_URL`: the live domain, e.g. `https://www.example.com`.
- [ ] **Enquiry delivery**: until at least one of these is set, forms truthfully report that enquiries are not sent.
  - Email: create a [Resend](https://resend.com) account, verify the sending domain, then set `RESEND_API_KEY`,
    `LEADS_TO_EMAIL` and `LEADS_FROM_EMAIL`.
  - Webhook: set `LEADS_WEBHOOK_URL` (and optionally `LEADS_WEBHOOK_SECRET`).
- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER`: the admissions WhatsApp number, if one is used.
- [ ] Send a test enquiry from each form (contact, apply, a program page, corporate) and confirm it arrives.

## 5. Legal

- [ ] Have the Privacy Policy and Terms (`src/content/pages/legal.ts`) reviewed by a lawyer. They are drafts that
      describe what the site does but name no legal entity, address or jurisdiction.
- [ ] If analytics or advertising tags are added, update the Privacy Policy and add consent where the law requires it.
- [ ] Confirm model releases or consent for every photo of an identifiable person.

## 6. Switch to live

- [ ] Remove `demo: true` from every entry that is now real.
- [ ] Set `contentMode: "live"` in `src/content/site.ts`. This removes the preview notice, allows search engines to
      index the site, publishes the sitemap in `robots.txt`, and turns on Course and FAQ structured data for real entries.
- [ ] Run `npm run typecheck`, `npm run lint` and `npm run build`.
- [ ] If the site is hosted on a serverless platform, enable the host's rate limiting for `/api/inquiry`.

## Not included in this version

- A CMS or admin dashboard (the content layer is ready for one; see the content guide).
- Online payment or account-based enrolment. Booking is by request: an advisor confirms each place.
- Online classes. The academy teaches on site only, and the site says so.
- Arabic content. The structure is prepared; see [LOCALIZATION.md](LOCALIZATION.md).
- Analytics.
