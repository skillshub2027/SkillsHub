import { Clapperboard, Gamepad2, Hourglass, Lightbulb, Palette, Puzzle, Rocket, Trophy, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { KidsBlocks } from "@/components/kids/KidsBlocks";
import { FaqList } from "@/components/shared/FaqList";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic, Reveal, Stagger, StaggerItem, Tilt, WordsReveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Tag";
import { getKids } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export async function generateMetadata() {
  const kids = await getKids();
  return pageMetadata({
    title: "Coding for Kids",
    description:
      "Coding classes for kids at Skills Hub Academy, taught in person in small groups. Children build their own games, stories and animations.",
    path: "/kids",
    image: kids.image.src,
  });
}

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/**
 * The page's own palette: the colours of the code blocks. Each carries the
 * text colour that stays readable on it.
 */
const palette = [
  { bg: "bg-[#ffb020]", text: "text-ink", soft: "bg-[#fff4d9]", ink: "text-[#8a5a00]" },
  { bg: "bg-azure", text: "text-white", soft: "bg-sky", ink: "text-azure-dark" },
  { bg: "bg-[#0e9f72]", text: "text-white", soft: "bg-[#dcf7ec]", ink: "text-[#0a6b4d]" },
  { bg: "bg-[#f25c4d]", text: "text-white", soft: "bg-[#ffe6e2]", ink: "text-[#a5281b]" },
  { bg: "bg-[#7257f5]", text: "text-white", soft: "bg-[#ece8ff]", ink: "text-[#4a33c2]" },
];

const exploreIcons: LucideIcon[] = [Gamepad2, Clapperboard, Puzzle, Rocket];
const skillIcons: LucideIcon[] = [Lightbulb, Hourglass, Palette, Trophy];

export default async function KidsPage() {
  const kids = await getKids();
  const bookHref = `/booking?program=${kids.programSlug}#book`;

  return (
    <>
      {/* Hero: the dark stage again, but the traces give way to code blocks. */}
      <section className="on-dark surface-night relative overflow-hidden">
        <div aria-hidden className="dot-grid absolute inset-0" />
        {/* Soft pools of the block colours. */}
        <div aria-hidden className="absolute -start-24 top-1/3 size-96 rounded-full bg-[#7257f5]/25 blur-[110px]" />
        <div aria-hidden className="absolute -end-10 bottom-0 size-80 rounded-full bg-[#0e9f72]/20 blur-[100px]" />

        <div className="shell relative grid items-center gap-x-14 gap-y-14 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Breadcrumbs
              crumbs={[
                { name: t.nav.home, path: "/" },
                { name: t.nav.kids, path: "/kids" },
              ]}
              className="rise-in mb-7"
            />
            <h1 className="t-h1">
              <WordsReveal text={kids.headlineStart} className="block" delay={0.1} />
              <WordsReveal text={kids.headlineAccent} className="block text-[#ffb020]" delay={0.35} />
            </h1>
            <p className="t-lead rise-in mt-6 max-w-[48ch] text-white/75" style={delay(0.7)}>
              {kids.lead}
            </p>
            <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(0.85)}>
              <Magnetic className="max-sm:block">
                <ButtonLink href={bookHref} size="lg" arrow className="max-sm:w-full max-sm:justify-between">
                  {t.actions.bookPlace}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="#explore" size="lg" variant="outline-light">
                See what they make
              </ButtonLink>
            </div>
          </div>

          <KidsBlocks lines={kids.blocks} />
        </div>
        <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
      </section>

      {/* What they make */}
      <section id="explore" className="scroll-mt-24 bg-white pb-20 pt-10 md:pb-28 md:pt-16" aria-labelledby="explore-title">
        <div className="shell">
          <Eyebrow>Projects</Eyebrow>
          <h2 id="explore-title" className="t-h2 mt-5">
            <WordsReveal text={kids.exploreTitle} onView />
          </h2>
          <p className="t-lead mt-4 max-w-[50ch] text-charcoal">{kids.exploreLead}</p>
          <Stagger list gap={0.08} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kids.explore.map((item, index) => {
              const color = palette[index % palette.length]!;
              const Icon = exploreIcons[index % exploreIcons.length]!;
              return (
                <StaggerItem list key={item.title} className="h-full">
                  <Tilt className="h-full" max={9}>
                    <div className={`flex h-full flex-col rounded-[2rem] p-7 ${color.soft}`}>
                      <span className={`flex size-16 items-center justify-center rounded-3xl shadow-[0_14px_30px_-14px_rgba(0,0,0,0.45)] ${color.bg} ${color.text}`}>
                        <Icon aria-hidden className="size-8" />
                      </span>
                      <h3 className="t-h3 mt-7">{item.title}</h3>
                      <p className="mt-2.5 text-charcoal">{item.text}</p>
                    </div>
                  </Tilt>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* How a class works */}
      <section className="band bg-chalk" aria-labelledby="class-title">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2 lg:items-center">
          <Reveal from="left" className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-[2.75rem] bg-[#7257f5]/20 blur-2xl" />
            <Photo image={kids.image} sizes="(min-width: 1024px) 44vw, 92vw" className="aspect-[3/2] rounded-[2.25rem]" />
          </Reveal>
          <div>
            <h2 id="class-title" className="t-h2">
              <WordsReveal text={kids.classTitle} onView />
            </h2>
            <Stagger list className="mt-8 grid gap-3">
              {kids.classPoints.map((point, index) => {
                const color = palette[(index + 1) % palette.length]!;
                return (
                  <StaggerItem list key={point}>
                    <div className="card flex items-center gap-4 p-4">
                      <span className={`flex size-11 flex-none items-center justify-center rounded-2xl font-display text-[1.125rem] font-semibold ${color.bg} ${color.text}`}>
                        {index + 1}
                      </span>
                      <span className="font-medium">{point}</span>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* What they take home */}
      <section className="band bg-white" aria-labelledby="skills-title">
        <div className="shell">
          <h2 id="skills-title" className="t-h2">
            <WordsReveal text={kids.skillsTitle} onView />
          </h2>
          <p className="t-lead mt-4 max-w-[50ch] text-charcoal">{kids.skillsLead}</p>
          <Stagger list gap={0.07} className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {kids.skills.map((skill, index) => {
              const color = palette[(index + 2) % palette.length]!;
              const Icon = skillIcons[index % skillIcons.length]!;
              return (
                <StaggerItem list key={skill.title}>
                  <span className={`flex size-14 items-center justify-center rounded-2xl ${color.soft} ${color.ink}`}>
                    <Icon aria-hidden className="size-7" />
                  </span>
                  <h3 className="t-h3 mt-5">{skill.title}</h3>
                  <p className="mt-2 text-charcoal">{skill.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* For parents */}
      {kids.parents.length > 0 ? (
        <section className="band bg-chalk" aria-labelledby="parents-title">
          <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Good to know</Eyebrow>
              <h2 id="parents-title" className="t-h2 mt-5">
                <WordsReveal text={kids.parentsTitle} onView />
              </h2>
            </div>
            <Reveal>
              <FaqList items={kids.parents} group="kids-parents" />
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Call to action, in the block colours. */}
      <section className="bg-chalk pb-10" aria-labelledby="kids-cta-title">
        <div className="shell">
          <Reveal from="scale">
            <div className="on-dark relative overflow-hidden rounded-[2.5rem] bg-[#7257f5] bg-[radial-gradient(40rem_26rem_at_100%_0%,rgba(255,176,32,0.55),transparent_60%),linear-gradient(135deg,#7257f5_0%,#0e77ea_100%)] px-7 py-14 text-white md:px-16 md:py-20">
              <h2 id="kids-cta-title" className="t-h1 max-w-[16ch]">
                <WordsReveal text={kids.ctaTitle} onView />
              </h2>
              <p className="t-lead mt-6 max-w-[46ch] text-white/90">{kids.ctaLead}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={bookHref} variant="light" size="lg" arrow>
                  {t.actions.seeDates}
                </ButtonLink>
                <ButtonLink href="/campus" variant="outline-light" size="lg">
                  {t.actions.seeCampus}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
