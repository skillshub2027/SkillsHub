import { ArrowUpRight, Building2, ClipboardCheck, MapPin, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ContactChannels } from "@/components/shared/ContactDetails";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { Reveal, Spotlight, Stagger, StaggerItem, WordsReveal } from "@/components/ui/motion";
import { Eyebrow, Tag } from "@/components/ui/Tag";
import { TraceField } from "@/components/ui/TraceField";
import { site } from "@/content/site";
import { getContact, getFormPrograms, getPageText } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { t } from "@/i18n";

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Skills Hub Academy admissions with a question about programs, dates, fees or training for your team.",
  path: "/contact",
});

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const shortcuts: { href: string; icon: LucideIcon; title: string; text: string; show: boolean }[] = [
  {
    href: "/booking",
    icon: ClipboardCheck,
    title: "Book a place",
    text: "Know what you want to study? Choose a start date and send your booking request.",
    show: true,
  },
  {
    href: "/corporate-training",
    icon: Building2,
    title: "Training for your team",
    text: "Tell us about your organisation and we will propose a program to suit it.",
    show: site.services.corporateTraining,
  },
  {
    href: "/campus",
    icon: MapPin,
    title: "See the campus",
    text: "Take a look at the classrooms, the coffee corner and the lounge before you visit.",
    show: true,
  },
];

export default async function ContactPage() {
  const [programs, contact, page] = await Promise.all([getFormPrograms(), getContact(), getPageText("contact")]);
  const { mapEmbedUrl, address } = contact;
  const { steps } = page;
  const links = shortcuts.filter((shortcut) => shortcut.show);

  return (
    <>
      {/* One stage: the invitation and channels on the left, the form as a lit card on the right. */}
      <section className="on-dark surface-night relative overflow-clip">
        <div aria-hidden className="dot-grid absolute inset-0" />
        <TraceField layout="band" className="opacity-60" />
        <div className="shell relative grid gap-x-14 gap-y-12 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1fr_1.08fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <Breadcrumbs
              crumbs={[
                { name: t.nav.home, path: "/" },
                { name: t.nav.contact, path: "/contact" },
              ]}
              className="rise-in mb-7"
            />
            <h1 className="t-h1">
              <WordsReveal text={page.headlineStart} className="block" delay={0.1} />
              <WordsReveal text={page.headlineAccent} className="block" wordClassName="text-glow" delay={0.3} />
            </h1>
            <p className="t-lead rise-in mt-6 max-w-[46ch] text-white/75" style={delay(0.6)}>
              {page.lead}
            </p>

            <div className="rise-in mt-10" style={delay(0.75)}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="font-display text-[1.0625rem] font-semibold">Reach us directly</h2>
                {site.contentMode === "demo" ? <Tag tone="glass">Details to be confirmed</Tag> : null}
              </div>
              <ContactChannels />
            </div>
          </div>

          <div className="panel-in relative" style={delay(0.25)}>
            <div aria-hidden className="absolute -inset-4 rounded-[3rem] bg-azure/30 blur-3xl" />
            <div className="relative rounded-[2rem] bg-white p-6 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/20 md:p-9">
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <h2 className="t-h3">Send an enquiry</h2>
                  <p className="t-small mt-1.5 text-mute">Fields marked optional can be left empty.</p>
                </div>
                <span aria-hidden className="relative mt-1 flex size-3 flex-none">
                  <span className="ping-soft absolute inset-0 rounded-full bg-azure" />
                  <span className="relative size-3 rounded-full bg-azure" />
                </span>
              </div>
              <InquiryForm
                programs={programs}
                contactEmail={contact.email}
                whatsappHref={whatsappUrl(t.whatsapp.general)}
                idPrefix="contact"
              />
            </div>
          </div>
        </div>
        <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
      </section>

      {/* What happens next: a real sequence, so the steps are numbered. */}
      <section className="bg-white pb-20 pt-10 md:pb-28 md:pt-16" aria-labelledby="next-title">
        <div className="shell">
          <Eyebrow>After you write</Eyebrow>
          <h2 id="next-title" className="t-h2 mt-5">
            <WordsReveal text="What happens next" onView />
          </h2>
          <Stagger list className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <StaggerItem list key={step.title} className="relative h-full">
                {/* The trace joining one step to the next. */}
                {index < steps.length - 1 ? (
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

      {/* Shortcuts for people who already know what they need */}
      <section className="bg-chalk py-20 md:py-28" aria-labelledby="shortcuts-title">
        <div className="shell">
          <h2 id="shortcuts-title" className="t-h2">
            <WordsReveal text="Looking for something specific?" onView />
          </h2>
          <Stagger list className="mt-12 grid gap-5 md:grid-cols-3">
            {links.map((shortcut) => {
              const Icon = shortcut.icon;
              return (
                <StaggerItem list key={shortcut.href} className="h-full">
                  <Spotlight
                    color="rgba(14, 119, 234, 0.12)"
                    className="card group h-full transition-[translate,box-shadow,border-color] duration-500 ease-out-quint hover:-translate-y-2 hover:border-azure/30 hover:shadow-[var(--shadow-lift)]"
                  >
                    <Link href={shortcut.href} className="relative flex h-full flex-col p-7">
                      <span className="flex items-start justify-between">
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-sky text-azure-deep transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:-rotate-6 group-hover:bg-azure-deep group-hover:text-white">
                          <Icon aria-hidden className="size-6" />
                        </span>
                        <span
                          aria-hidden
                          className="flex size-11 items-center justify-center rounded-full bg-chalk text-ink transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:rotate-45 group-hover:bg-azure-deep group-hover:text-white rtl:-scale-x-100"
                        >
                          <ArrowUpRight className="size-5" />
                        </span>
                      </span>
                      <span className="t-h3 mt-6 block">{shortcut.title}</span>
                      <span className="mt-2.5 block text-charcoal">{shortcut.text}</span>
                    </Link>
                  </Spotlight>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* A map appears only for a verified address with an embed URL set in site.ts. */}
      {mapEmbedUrl && address ? (
        <section aria-label="Map" className="bg-chalk pb-20 md:pb-28">
          <Reveal className="shell">
            <iframe
              src={mapEmbedUrl}
              title={`Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[28rem] w-full rounded-[2rem] border-0 shadow-[var(--shadow-card)]"
            />
          </Reveal>
        </section>
      ) : null}
    </>
  );
}
