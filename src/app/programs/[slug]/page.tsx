import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { FaqList } from "@/components/shared/FaqList";
import { JsonLd } from "@/components/shared/JsonLd";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { AccordionItem } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Parallax, Reveal, WordsReveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import { TraceField } from "@/components/ui/TraceField";
import { site } from "@/content/site";
import {
  getCategory,
  getInstructorsForProgram,
  getProgram,
  getProgramHref,
  getProgramLabels,
  getProgramSummaries,
  getRelatedPrograms,
} from "@/lib/content";
import { totalHours, workload } from "@/lib/format";
import { breadcrumbJsonLd, courseJsonLd, pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const program = await getProgram((await params).slug);
  if (!program) return {};
  return pageMetadata({
    title: program.title,
    description: program.summary,
    path: `/programs/${program.slug}`,
    image: program.cover.src,
  });
}

const labelTone = { featured: "white", new: "azure", upcoming: "glass" } as const;
const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-12 first-of-type:border-t-0 first-of-type:pt-0 md:py-16">
      <h2 id={`${id}-title`} className="t-h2 text-[clamp(1.6rem,2.6vw,2.25rem)]">
        {title}
      </h2>
      <div className="mt-7">{children}</div>
    </section>
  );
}

function NodeList({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid gap-x-10 gap-y-3.5 sm:grid-cols-2" : "space-y-3.5"}>
      {items.map((item) => (
        <li key={item} className="flex items-baseline gap-3">
          <span aria-hidden className="node" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * What a program is and what it teaches. Dates, fees and the booking form are
 * not here: they live on the Booking page, which every call to action leads to.
 */
export default async function ProgramPage({ params }: PageProps) {
  const program = await getProgram((await params).slug);
  if (!program) notFound();

  // A program with a page of its own elsewhere (kids coding) has one home, not two.
  const home = await getProgramHref(program);
  if (home !== `/programs/${program.slug}`) redirect(home);

  const [category, instructors, related] = await Promise.all([
    getCategory(program.categoryId),
    getInstructorsForProgram(program),
    getRelatedPrograms(program, 3),
  ]);
  const relatedCards = await getProgramSummaries(related);
  const labels = getProgramLabels(program);
  const bookHref = `/booking?program=${program.slug}`;

  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.programs, path: "/programs" },
    { name: program.title, path: `/programs/${program.slug}` },
  ];

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "for-who", label: "For who" },
    { id: "curriculum", label: "Curriculum" },
    ...(instructors.length > 0 ? [{ id: "instructors", label: instructors.length > 1 ? t.program.instructors : t.program.instructor }] : []),
    ...(program.certificate ? [{ id: "certificate", label: t.program.certificate }] : []),
    ...(program.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
  ];

  const facts: { label: string; value: string }[] = [
    { label: t.program.level, value: t.levels[program.level] },
    { label: t.program.duration, value: workload(program) },
    { label: "Where", value: "In person, at the academy" },
    { label: t.program.certificate, value: program.certificate ? program.certificate.title : t.program.noCertificate },
  ];

  return (
    <>
      {/* 1. Hero */}
      <section className="on-dark surface-night relative overflow-hidden">
        <div aria-hidden className="dot-grid absolute inset-0" />
        <TraceField layout="band" className="opacity-70" />
        <div className="shell relative grid gap-x-14 gap-y-12 pb-14 pt-32 md:pt-40 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs crumbs={crumbs} className="rise-in mb-7" />
            <div className="rise-in flex flex-wrap items-center gap-2" style={delay(0.05)}>
              {category ? (
                <Link href={`/programs?category=${category.slug}`} className="inline-flex min-h-10 items-center">
                  <Tag tone="glass" className="transition-colors hover:bg-white/20">
                    {category.name}
                  </Tag>
                </Link>
              ) : null}
              {labels.map((label) => (
                <Tag key={label} tone={labelTone[label]}>
                  {t.labels[label]}
                </Tag>
              ))}
            </div>
            <h1 className="t-h1 mt-5">
              <WordsReveal text={program.title} delay={0.1} />
            </h1>
            <p className="t-lead rise-in mt-6 max-w-[52ch] text-white/75" style={delay(0.45)}>
              {program.summary}
            </p>
            <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(0.55)}>
              <ButtonLink href={bookHref} size="lg" arrow>
                {t.actions.seeDates}
              </ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="outline-light">
                {t.actions.speakToAdvisor}
              </ButtonLink>
            </div>
          </div>
          <Parallax distance={28} className="panel-in">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-azure/25 blur-2xl" />
              <Photo
                image={program.cover}
                priority
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="aspect-[4/3] rounded-[2rem] ring-1 ring-white/15 lg:aspect-[5/4]"
              />
            </div>
          </Parallax>
        </div>

        {/* Facts strip: the things people check first. */}
        <div className="shell relative pb-16 md:pb-20">
          <dl className="glass grid grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`border-white/12 p-5 md:p-6 ${index % 2 === 1 ? "border-s" : ""} ${index > 1 ? "border-t lg:border-t-0" : ""} ${index === 2 ? "lg:border-s" : ""}`}
              >
                <dt className="text-[0.8125rem] font-semibold text-white/60">{fact.label}</dt>
                <dd className="t-h4 mt-1.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
      </section>

      {/* 3. Body, with a booking prompt alongside on wide screens */}
      <div className="bg-white">
        <div className="shell grid gap-x-16 pb-12 pt-6 md:pb-16 md:pt-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="min-w-0">
            {/* On small screens: jump links, in the flow of the page so they never cover the text. */}
            <nav aria-label="On this page" className="mb-10 lg:hidden">
              <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {sections.map((section) => (
                  <li key={section.id} className="flex-none">
                    <a
                      href={`#${section.id}`}
                      className="flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-[0.9375rem] font-semibold text-charcoal"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {program.demo ? (
              <p className="t-small mb-10 flex items-start gap-3 rounded-2xl border border-dashed border-ink/30 p-4 text-charcoal">
                <Tag tone="demo" className="flex-none">
                  {t.demo.tag}
                </Tag>
                {t.demo.program}
              </p>
            ) : null}

            <Block id="overview" title="Program overview">
              <div className="t-lead max-w-[62ch] space-y-4 text-charcoal">
                {program.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className="t-h3 mt-12">What you will learn</h3>
              <div className="mt-5">
                <NodeList items={program.outcomes} columns />
              </div>
            </Block>

            <Block id="for-who" title="Who this program is for">
              <ul className="grid gap-4 md:grid-cols-3">
                {program.audience.map((persona) => (
                  <li key={persona.title} className="rounded-3xl bg-chalk p-6">
                    <h3 className="t-h4">{persona.title}</h3>
                    <p className="t-small mt-2 text-charcoal">{persona.description}</p>
                  </li>
                ))}
              </ul>
              {program.prerequisites.length > 0 ? (
                <>
                  <h3 className="t-h3 mt-12">Before you start</h3>
                  <div className="mt-5">
                    <NodeList items={program.prerequisites} />
                  </div>
                </>
              ) : null}
            </Block>

            <Block id="curriculum" title="Curriculum">
              <p className="max-w-[62ch] text-charcoal">
                {program.modules.length} modules, {t.program.totalHours(totalHours(program))}.
              </p>
              <div className="mt-6 grid gap-3">
                {program.modules.map((module, index) => (
                  <AccordionItem
                    key={module.title}
                    title={module.title}
                    meta={module.hours ? t.program.hours(module.hours) : undefined}
                    defaultOpen={index === 0}
                  >
                    {module.summary ? <p className="mb-4">{module.summary}</p> : null}
                    <ul className="space-y-2">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex items-baseline gap-3">
                          <span aria-hidden className="size-1 flex-none -translate-y-1 rounded-full bg-charcoal" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </AccordionItem>
                ))}
              </div>
              {program.finalProject ? (
                <div className="mt-6 rounded-3xl bg-sky p-6 md:p-8">
                  <p className="text-[0.8125rem] font-semibold text-azure-dark">Final project</p>
                  <h3 className="t-h3 mt-1.5">{program.finalProject.title}</h3>
                  <p className="mt-3 max-w-[58ch] text-charcoal">{program.finalProject.description}</p>
                </div>
              ) : null}

              {program.methodology.length > 0 ? (
                <>
                  <h3 className="t-h3 mt-12">How you will learn</h3>
                  <div className="mt-5 max-w-[62ch]">
                    <NodeList items={program.methodology} />
                  </div>
                </>
              ) : null}
            </Block>

            {instructors.length > 0 ? (
              <Block id="instructors" title={instructors.length > 1 ? "Your instructors" : "Your instructor"}>
                <ul className="space-y-10">
                  {instructors.map((instructor) => (
                    <li key={instructor.id} className="grid gap-x-8 gap-y-5 sm:grid-cols-[11rem_1fr] sm:items-start">
                      <Photo
                        image={instructor.portrait}
                        alt={`Portrait of ${instructor.fullName}`}
                        sizes="176px"
                        className="aspect-[4/5] w-44 rounded-3xl"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="t-h3">{instructor.fullName}</h3>
                          {instructor.demo ? <Tag tone="demo">{t.demo.tag}</Tag> : null}
                        </div>
                        <p className="mt-1 font-medium">{instructor.title}</p>
                        <p className="mt-3 max-w-[56ch] text-charcoal">{instructor.intro}</p>
                        <Link href={`/instructors/${instructor.slug}`} className="link mt-4 inline-flex min-h-11 items-center font-semibold">
                          {t.actions.viewProfile}
                          <span className="sr-only">: {instructor.fullName}</span>
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </Block>
            ) : null}

            {program.certificate ? (
              <Block id="certificate" title={t.program.certificate}>
                <p className="max-w-[62ch] text-charcoal">
                  Learners who meet the requirements below receive a Skills Hub {program.certificate.title}.
                </p>
                <div className="mt-5">
                  <NodeList items={program.certificate.requirements} />
                </div>
                {site.services.certificates ? (
                  <Link href="/certificates" className="link mt-5 inline-flex min-h-11 items-center font-semibold">
                    How certificates work
                  </Link>
                ) : null}
              </Block>
            ) : null}

            {program.faqs.length > 0 ? (
              <Block id="faq" title="Questions about this program">
                <FaqList items={program.faqs} group="program-faq" />
                {program.demo ? <p className="t-small mt-4 text-mute">{t.demo.draftAnswers}</p> : null}
              </Block>
            ) : null}
          </div>

          {/* Booking prompt: one clear next step, kept in view. */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <nav aria-label="On this page" className="card p-3">
                <p className="px-3 pb-1 pt-2 text-[0.8125rem] font-semibold text-mute">On this page</p>
                <ul>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-[0.9375rem] font-semibold text-charcoal transition-colors hover:bg-chalk hover:text-azure-deep"
                      >
                        <span aria-hidden className="node opacity-50" />
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            <div className="on-dark surface-night overflow-hidden rounded-3xl p-7 shadow-[var(--shadow-lift)]">
              <p className="font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.02em]">Ready to start {program.title}?</p>
              <p className="t-small mt-3 text-white/75">Start dates, fees and the booking form are on the Booking page.</p>
              <div className="mt-6 grid gap-2.5">
                <ButtonLink href={bookHref} arrow className="justify-between">
                  {t.actions.seeDates}
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline-light">
                  {t.actions.speakToAdvisor}
                </ButtonLink>
              </div>
            </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 4. Related programs */}
      {relatedCards.length > 0 ? (
        <section className="band bg-chalk" aria-labelledby="related-title">
          <div className="shell">
            <h2 id="related-title" className="t-h2">
              Related programs
            </h2>
            <Reveal>
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedCards.map((related) => (
                  <li key={related.id}>
                    <ProgramCard program={related} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Mobile: the booking link stays within reach while reading. */}
      <div data-sticky-cta className="fixed inset-x-3 bottom-3 z-30 rounded-full border border-line bg-white/95 shadow-[0_18px_50px_-16px_rgba(11,21,38,0.5)] backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-4 py-2 pe-2 ps-6">
          <p className="min-w-0 truncate font-semibold">{program.title}</p>
          <ButtonLink href={bookHref} className="flex-none">
            {t.actions.bookPlace}
          </ButtonLink>
        </div>
      </div>

      <JsonLd data={courseJsonLd(program)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
