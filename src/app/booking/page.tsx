import { InquiryForm } from "@/components/forms/InquiryForm";
import { SessionList } from "@/components/programs/SessionList";
import { PageHero } from "@/components/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem, WordsReveal } from "@/components/ui/motion";
import { Eyebrow, Tag } from "@/components/ui/Tag";
import { getContact, getFormPrograms, getPageText, getProgram, getSessionRows } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { t } from "@/i18n";

export const metadata = pageMetadata({
  title: "Booking",
  description:
    "Upcoming start dates at Skills Hub Academy and how to book a place. Choose a date and send a booking request; an advisor confirms your place.",
  path: "/booking",
});

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

/**
 * The one place to book: every start date, what it costs, and the request
 * form. Program pages link here with their program prefilled.
 */
export default async function BookingPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const [page, sessions, programs, program, contact] = await Promise.all([
    getPageText("booking"),
    getSessionRows(),
    getFormPrograms(),
    getProgram(first(query.program)),
    getContact(),
  ]);
  const selectedSession = sessions.find((session) => session.id === first(query.session));
  // When someone arrives from a program page, that program's dates come first.
  const ordered = program
    ? [...sessions.filter((session) => session.program.slug === program.slug), ...sessions.filter((session) => session.program.slug !== program.slug)]
    : sessions;

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.booking, path: "/booking" },
        ]}
      >
        <ButtonLink href="#book" size="lg" arrow>
          {page.formTitle}
        </ButtonLink>
      </PageHero>

      {/* How it works: a real sequence, so the steps are numbered. */}
      <section className="bg-white pb-16 pt-8 md:pb-24 md:pt-12" aria-labelledby="steps-title">
        <div className="shell">
          <h2 id="steps-title" className="t-h2">
            <WordsReveal text={page.stepsTitle} onView />
          </h2>
          <Stagger list className="mt-10 grid gap-5 md:grid-cols-3">
            {page.steps.map((step, index) => (
              <StaggerItem list key={step.title} className="relative h-full">
                {index < page.steps.length - 1 ? (
                  <span aria-hidden className="absolute start-[4.5rem] top-[3.25rem] hidden h-0.5 w-[calc(100%-3rem)] bg-gradient-to-r from-azure/50 to-azure/0 md:block rtl:bg-gradient-to-l" />
                ) : null}
                <div className="relative h-full rounded-3xl bg-chalk p-7">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-azure-deep font-display text-[1.25rem] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(14,119,234,0.8)]">
                    {index + 1}
                  </span>
                  <h3 className="t-h3 mt-6">{step.title}</h3>
                  <p className="mt-2.5 text-charcoal">{step.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Start dates */}
      <section id="dates" className="band scroll-mt-20 bg-chalk" aria-labelledby="dates-title">
        <div className="shell">
          <Eyebrow>{t.program.nextStart}</Eyebrow>
          <h2 id="dates-title" className="t-h2 mt-5">
            <WordsReveal text={page.datesTitle} onView />
          </h2>
          <p className="t-lead mt-4 max-w-[54ch] text-charcoal">{page.datesLead}</p>

          {ordered.length > 0 ? (
            <Reveal className="mt-10">
              <SessionList sessions={ordered} selectedId={selectedSession?.id} />
            </Reveal>
          ) : (
            <div className="card mt-10 max-w-2xl p-7 md:p-9">
              <h3 className="t-h3">New dates are being scheduled</h3>
              <p className="mt-3 text-charcoal">
                Send a booking request below with the program you want, and we will contact you as soon as its next start date
                is confirmed.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* The request form */}
      <section id="book" className="band scroll-mt-20 bg-white" aria-labelledby="book-title">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="book-title" className="t-h2">
              {page.formTitle}
            </h2>
            <p className="t-lead mt-4 max-w-[40ch] text-charcoal">{page.formLead}</p>

            {/* What has been chosen, said back plainly. */}
            {selectedSession ? (
              <div className="mt-7 rounded-3xl bg-sky p-6">
                <Tag tone="azure">Selected date</Tag>
                <p className="t-h4 mt-3">{selectedSession.program.title}</p>
                <p className="t-small mt-1 text-charcoal">
                  Starts {formatDate(selectedSession.startDate)}. {selectedSession.days}, {selectedSession.time}.
                </p>
              </div>
            ) : null}

            <p className="t-small mt-6 max-w-[44ch] text-mute">{page.note}</p>
          </div>

          <div className="card p-6 md:p-9">
            <InquiryForm
              // Re-created when the choice in the address changes, so the prefilled values follow it.
              key={`${program?.slug ?? "none"}-${selectedSession?.id ?? "none"}`}
              kind="booking"
              programs={programs}
              defaultProgram={program?.slug ?? ""}
              defaultSession={selectedSession?.id ?? ""}
              contactEmail={contact.email}
              whatsappHref={whatsappUrl(program ? t.whatsapp.program(program.title) : t.whatsapp.booking)}
              idPrefix="booking"
            />
          </div>
        </div>
      </section>
    </>
  );
}
