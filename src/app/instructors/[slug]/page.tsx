import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Parallax, WordsReveal } from "@/components/ui/motion";
import { TraceField } from "@/components/ui/TraceField";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import { getInstructor, getInstructors, getProgramSummaries, getProgramsByInstructor } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getInstructors()).map((instructor) => ({ slug: instructor.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const instructor = await getInstructor((await params).slug);
  if (!instructor) return {};
  return pageMetadata({
    title: `${instructor.fullName}, ${instructor.title}`,
    description: instructor.intro,
    path: `/instructors/${instructor.slug}`,
    image: instructor.portrait.src,
  });
}

const socialLabels = { linkedin: "LinkedIn", website: "Website", x: "X" } as const;

export default async function InstructorPage({ params }: PageProps) {
  const instructor = await getInstructor((await params).slug);
  if (!instructor) notFound();

  const programs = await getProgramSummaries(await getProgramsByInstructor(instructor.id));
  const firstName = instructor.fullName.split(" ")[0];
  const socials = (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).filter((key) => instructor.social[key]);
  const crumbs = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.instructors, path: "/instructors" },
    { name: instructor.fullName, path: `/instructors/${instructor.slug}` },
  ];

  return (
    <>
      <section className="on-dark surface-night relative overflow-hidden">
        <div aria-hidden className="dot-grid absolute inset-0" />
        <TraceField layout="band" className="opacity-70" />
        <div className="shell relative grid gap-x-16 gap-y-12 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center">
          <div>
            <Breadcrumbs crumbs={crumbs} className="rise-in mb-7" />
            <div className="rise-in" style={{ "--delay": "0.05s" } as React.CSSProperties}>
              <Tag tone="glass">{instructor.specialty}</Tag>
            </div>
            <h1 className="t-h1 mt-5">
              <WordsReveal text={instructor.fullName} delay={0.1} />
            </h1>
            <p className="t-h3 rise-in mt-4 font-medium text-azure-bright" style={{ "--delay": "0.4s" } as React.CSSProperties}>
              {instructor.title}
            </p>
            <p className="t-lead rise-in mt-6 max-w-[54ch] text-white/75" style={{ "--delay": "0.5s" } as React.CSSProperties}>
              {instructor.intro}
            </p>
            <div className="rise-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--delay": "0.6s" } as React.CSSProperties}>
              {programs.length > 0 ? (
                <ButtonLink href="#programs" size="lg" arrow>
                  {t.actions.viewPrograms}
                </ButtonLink>
              ) : null}
              {socials.map((key) => (
                <a
                  key={key}
                  href={instructor.social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-azure-bright underline underline-offset-4"
                >
                  {socialLabels[key]}
                </a>
              ))}
            </div>
          </div>
          <Parallax distance={28} className="panel-in mx-auto w-full max-w-md">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-azure/30 blur-2xl" />
              <Photo
                image={instructor.portrait}
                alt={`Portrait of ${instructor.fullName}`}
                priority
                sizes="(min-width: 1024px) 26rem, 92vw"
                className="aspect-[4/5] rounded-[2rem] ring-1 ring-white/15"
              />
            </div>
          </Parallax>
        </div>
        <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
      </section>

      <section className="band-tight bg-white">
        <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {instructor.demo ? (
              <p className="t-small mb-10 flex items-start gap-3 border border-dashed border-ink/40 p-4 text-charcoal">
                <Tag tone="demo" className="flex-none">
                  {t.demo.tag}
                </Tag>
                {t.demo.profile}
              </p>
            ) : null}

            <h2 className="t-h2 text-[clamp(1.6rem,2.6vw,2.25rem)]">About {firstName}</h2>
            <div className="mt-6 max-w-[62ch] space-y-4 text-charcoal">
              {instructor.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {instructor.teachingPhilosophy ? (
              <figure className="mt-12 rounded-3xl bg-sky p-7 md:p-9">
                <figcaption className="t-fact text-mute">Teaching philosophy</figcaption>
                <blockquote className="t-h3 mt-2 max-w-[30ch] font-medium md:text-[1.75rem]">
                  “{instructor.teachingPhilosophy}”
                </blockquote>
              </figure>
            ) : null}

            {instructor.experience.length > 0 ? (
              <>
                <h2 className="t-h2 mt-14 text-[clamp(1.6rem,2.6vw,2.25rem)]">Professional background</h2>
                <ul className="mt-6 border-t border-ink/15">
                  {instructor.experience.map((entry) => (
                    <li key={entry.role} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[1fr_auto]">
                      <div>
                        <h3 className="t-h4">{entry.role}</h3>
                        <p className="t-small mt-1 text-charcoal">{entry.organisation}</p>
                      </div>
                      <p className="t-fact text-mute">{entry.period}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <div className="space-y-12 lg:border-s lg:border-line lg:ps-12">
            <div>
              <h2 className="t-h3">Areas of expertise</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {instructor.expertise.map((item) => (
                  <li key={item}>
                    <Tag className="h-8 px-3 text-[0.875rem]">{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            {instructor.qualifications.length > 0 ? (
              <div>
                <h2 className="t-h3">Qualifications</h2>
                <ul className="mt-4 space-y-3">
                  {instructor.qualifications.map((item) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <span aria-hidden className="node" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {programs.length > 0 ? (
        <section id="programs" className="band-tight scroll-mt-24 bg-chalk" aria-labelledby="teaches-title">
          <div className="shell">
            <h2 id="teaches-title" className="t-h2">
              Programs {firstName} teaches
            </h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <li key={program.id} className="[--color-line:var(--color-chalk-deep)]">
                  <ProgramCard program={program} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
