import { Coffee, MapPin } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Counter, Magnetic, ScrollDrift, WordsReveal } from "@/components/ui/motion";
import { Eyebrow } from "@/components/ui/Tag";
import { TraceField } from "@/components/ui/TraceField";
import { site } from "@/content/site";
import { getHome } from "@/lib/content";
import { t } from "@/i18n";

interface HeroProps {
  programCount: number;
  categoryNames: string[];
  instructorCount: number;
}

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/**
 * A dark stage. The logo's circuit traces draw themselves across it and carry
 * pulses of light; the headline rises word by word; the photographs float and
 * drift apart as the page scrolls away.
 */
export async function Hero({ programCount, categoryNames, instructorCount }: HeroProps) {
  const { hero } = await getHome();

  // Counted from the catalogue itself, so the numbers stay true as content changes.
  const facts = [
    { value: programCount, label: programCount === 1 ? "Program" : "Programs" },
    { value: categoryNames.length, label: "Subject areas" },
    { value: instructorCount, label: instructorCount === 1 ? "Instructor" : "Instructors" },
  ].filter((fact) => fact.value > 0);

  return (
    <section className="on-dark surface-night relative overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <TraceField layout="hero" />

      <div className="shell relative grid items-center gap-x-12 gap-y-16 pb-16 pt-28 md:pt-36 lg:min-h-[48rem] lg:grid-cols-[1.12fr_1fr] lg:pb-20">
        <div>
          <div className="rise-in">
            <Eyebrow tone="dark">{site.tagline}</Eyebrow>
          </div>
          <h1 className="t-display mt-6 text-[clamp(2.85rem,6.6vw,5.75rem)]">
            <WordsReveal text={hero.headlineStart} className="block" delay={0.15} />
            <WordsReveal text={hero.headlineAccent} className="block" wordClassName="text-glow" delay={0.4} />
          </h1>
          <p className="t-lead rise-in mt-8 max-w-[46ch] text-white/75" style={delay(0.85)}>
            {hero.lead}
          </p>
          <div className="rise-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(1)}>
            <Magnetic className="max-sm:block">
              <ButtonLink href="/programs" size="lg" arrow className="max-sm:w-full max-sm:justify-between">
                {t.actions.explorePrograms}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/booking" size="lg" variant="outline-light">
              {t.actions.bookPlace}
            </ButtonLink>
          </div>

          <dl className="rise-in mt-11 grid max-w-xl grid-cols-3 divide-x divide-white/12 rtl:divide-x-reverse" style={delay(1.15)}>
            {facts.map((fact) => (
              <div key={fact.label} className="px-5 first:ps-0">
                <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.03em]">
                  <Counter value={fact.value} />
                </dd>
                <dt className="mt-2 text-[0.875rem] text-white/60">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Collage */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div aria-hidden className="absolute inset-[8%] rounded-full bg-azure/40 blur-[90px]" />

          <ScrollDrift y={-70} className="panel-in relative ms-auto w-[76%]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/20">
              <Image src={hero.main.src} alt={hero.main.alt} fill priority sizes="(min-width: 1024px) 34vw, 70vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
            </div>
          </ScrollDrift>

          <ScrollDrift y={-150} rotate={-4} className="panel-in absolute bottom-[10%] start-0 w-[44%] sm:bottom-[6%] sm:w-[48%]">
            <div className="relative aspect-square -rotate-3 overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)] ring-4 ring-night">
              <Image src={hero.detail.src} alt={hero.detail.alt} fill priority sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
            </div>
          </ScrollDrift>

          {/* Two floating cards: what makes the academy what it is. */}
          {hero.badgeOne.value ? (
            <div className="rise-in absolute -top-5 end-[4%] sm:end-auto sm:start-[8%]" style={delay(1.2)}>
              <div className="glass flex animate-float items-center gap-3 py-3 pe-5 ps-3 max-sm:bg-night/80 motion-reduce:animate-none">
                <span className="flex size-11 items-center justify-center rounded-xl bg-azure text-white">
                  <MapPin aria-hidden className="size-5" />
                </span>
                <p className="leading-tight">
                  <span className="block text-[0.75rem] text-white/65">{hero.badgeOne.label}</span>
                  <span className="block font-display text-[1.0625rem] font-semibold">{hero.badgeOne.value}</span>
                </p>
              </div>
            </div>
          ) : null}

          {hero.badgeTwo.value ? (
            <div className="rise-in absolute -bottom-6 end-0 sm:end-[4%]" style={delay(1.4)}>
              <div className="glass flex animate-float items-center gap-3 py-3 pe-5 ps-3 [animation-delay:-3.5s] max-sm:bg-night/80 motion-reduce:animate-none">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white text-azure-deep">
                  <Coffee aria-hidden className="size-5" />
                </span>
                <p className="leading-tight">
                  <span className="block text-[0.75rem] text-white/65">{hero.badgeTwo.label}</span>
                  <span className="block font-display text-[1.0625rem] font-semibold">{hero.badgeTwo.value}</span>
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Subject areas, running along the foot of the stage. */}
      {categoryNames.length > 0 ? (
        <Marquee duration={36} className="relative border-t border-white/10 py-5">
          {categoryNames.map((name) => (
            <span key={name} className="flex items-center gap-8 pe-8 font-display text-[1.25rem] font-medium text-white/55">
              {name}
              <span aria-hidden className="node border-azure-bright/70" />
            </span>
          ))}
        </Marquee>
      ) : null}

      <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
    </section>
  );
}
