import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { FaqList } from "@/components/shared/FaqList";
import { PageHero } from "@/components/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/motion";
import { site } from "@/content/site";
import { getContact, getFaqs, getFormPrograms } from "@/lib/content";
import { img } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { t } from "@/i18n";

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: "Corporate Training",
  description:
    "Training designed around your team, taught in person at Skills Hub Academy and adapted to your organisation's goals and schedule.",
  path: "/corporate-training",
  image: "/images/corporate/corporate-training.jpg",
});

const offers = [
  {
    title: "Tailored programs",
    text: "We start from what your people need to be able to do, then adapt an existing program or design a new one around it.",
  },
  {
    title: "Taught at the academy",
    text: "Your team learns in person in our fully equipped classrooms, away from the interruptions of the office.",
  },
  {
    title: "A schedule that fits",
    text: "Intensive days, weekly sessions or short workshops, planned around busy periods.",
  },
  {
    title: "Clear follow-up",
    text: "You receive a summary of what was covered and how the group got on, with suggestions for what to do next.",
  },
];

// A real sequence, so the steps are numbered.
const process = [
  { title: "Tell us what you need", text: "Send the form below with your goals and the size of your team." },
  { title: "We talk it through", text: "A short conversation to understand roles, starting levels and constraints." },
  { title: "You receive a proposal", text: "Content outline, schedule and cost, for you to review." },
  { title: "We deliver the training", text: "Taught by Skills Hub instructors, with a debrief afterwards." },
];

export default async function CorporateTrainingPage() {
  if (!site.services.corporateTraining) notFound();
  const [programs, faqs, contact] = await Promise.all([getFormPrograms(), getFaqs("corporate"), getContact()]);

  return (
    <>
      <PageHero
        title="Empower your team. Strengthen your organization."
        lead="Skills Hub designs and delivers training around the people and goals of your organisation."
        image={img("corporate/corporate-training.jpg")}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.corporate, path: "/corporate-training" },
        ]}
      >
        <ButtonLink href="#enquire" size="lg" arrow>
          {t.actions.corporateEnquiry}
        </ButtonLink>
      </PageHero>

      <section className="band bg-white" aria-labelledby="offer-title">
        <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_2fr]">
          <h2 id="offer-title" className="t-h2">
            What we offer organisations
          </h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {offers.map((offer) => (
              <div key={offer.title} className="rounded-3xl bg-chalk p-6 transition-[translate,box-shadow,background-color] duration-500 ease-out-quint hover:-translate-y-1 hover:bg-white hover:shadow-[var(--shadow-lift)]">
                <dt className="t-h3 flex items-baseline gap-3">
                  <span aria-hidden className="node" />
                  {offer.title}
                </dt>
                <dd className="mt-2 ps-[1.45rem] text-charcoal">{offer.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark surface-night band" aria-labelledby="process-title">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="process-title" className="t-h2">
              How it works
            </h2>
            <ol className="mt-10">
              {process.map((step, index) => (
                <li key={step.title} className="relative flex gap-5 pb-9 last:pb-0">
                  {index < process.length - 1 ? (
                    <span aria-hidden className="absolute bottom-0 start-[0.9375rem] top-9 w-0.5 bg-white/30" />
                  ) : null}
                  <span className="t-fact flex size-8 flex-none items-center justify-center rounded-full border-2 border-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="t-h3">{step.title}</h3>
                    <p className="mt-2 max-w-[44ch] text-white/85">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Reveal>
            <Photo image={img("corporate/corporate-workshop.jpg")} slope="fall" sizes="(min-width: 1024px) 44vw, 92vw" className="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      <section id="enquire" className="band scroll-mt-20 bg-chalk" aria-labelledby="corporate-form-title">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 id="corporate-form-title" className="t-h2">
              Tell us about your team
            </h2>
            <p className="t-lead mt-4 max-w-[40ch] text-charcoal">
              A few details are enough to start. We will reply to arrange a conversation.
            </p>
          </div>
          <div className="card p-6 md:p-9">
          <InquiryForm
            kind="corporate"
            programs={programs}
            contactEmail={contact.email}
            whatsappHref={whatsappUrl(t.whatsapp.corporate)}
            idPrefix="corporate"
            submitLabel="Send corporate enquiry"
          />
          </div>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section className="band-tight bg-white" aria-labelledby="corporate-faq-title">
          <div className="shell"><div className="max-w-4xl">
            <h2 id="corporate-faq-title" className="t-h2">
              Common questions
            </h2>
            <div className="mt-8">
              <FaqList items={faqs} group="corporate-faq" />
            </div>
          </div></div>
        </section>
      ) : null}
    </>
  );
}
