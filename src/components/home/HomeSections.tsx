import { ArrowUpRight, Briefcase, HeartHandshake, Route, TrendingUp, UserRoundCheck, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/shared/FaqList";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic, Reveal, Spotlight, Stagger, StaggerItem, WordsReveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { Eyebrow, Tag } from "@/components/ui/Tag";
import { TraceField } from "@/components/ui/TraceField";
import { storiesPlaceholder } from "@/content/pages/home";
import { site } from "@/content/site";
import type { Category, Faq, Testimonial } from "@/content/types";
import { getHome } from "@/lib/content";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";

// ── Categories: a bento of photographs ──────────────────────────────────────

// Tile shapes for a 4-column grid, repeating every six categories.
const categoryTiles = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
];

export async function Categories({ categories }: { categories: (Category & { programCount: number })[] }) {
  if (categories.length === 0) return null;
  const home = await getHome();
  return (
    <section className="on-dark surface-night relative overflow-hidden" aria-labelledby="categories-title">
      <TraceField layout="corner" className="opacity-40" />
      <div className="shell band relative">
        <SectionHead id="categories-title" eyebrow="Subject areas" title={home.categories.title} lead={home.categories.lead} tone="dark" />
        <Stagger list gap={0.07} className="mt-12 grid auto-rows-[13rem] gap-4 sm:grid-cols-2 md:mt-16 lg:auto-rows-[15rem] lg:grid-cols-4">
          {categories.map((category, index) => (
            <StaggerItem list key={category.id} className={cn("group relative", categoryTiles[index % categoryTiles.length])}>
              <Link
                href={`/programs?category=${category.slug}`}
                className="relative flex h-full flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[var(--shadow-glow)]"
              >
                <Image
                  src={category.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1100ms] ease-out-quint group-hover:scale-110"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/75 to-night/20 transition-opacity duration-500 group-hover:opacity-80" />
                <span aria-hidden className="absolute inset-0 bg-azure-deep/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-azure-deep/50" />
                <span
                  aria-hidden
                  className="absolute end-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:rotate-45 group-hover:bg-white group-hover:text-ink rtl:-scale-x-100"
                >
                  <ArrowUpRight className="size-5" />
                </span>
                <span className="relative">
                  <span className="text-[0.8125rem] font-semibold text-azure-bright">{t.directory.results(category.programCount)}</span>
                  <span className="mt-1 block font-display text-[clamp(1.35rem,2vw,1.85rem)] font-semibold leading-tight tracking-[-0.02em]">
                    {category.name}
                  </span>
                  <span className="mt-2 block max-w-[38ch] text-[0.9375rem] text-white/75 lg:translate-y-2 lg:opacity-0 lg:transition-[opacity,translate] lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {category.description}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ── Why Skills Hub ──────────────────────────────────────────────────────────

// One icon per reason, in the order they appear in the content file.
const reasonIcons = [UserRoundCheck, Wrench, Route, HeartHandshake, Briefcase, TrendingUp];

export async function WhyUs() {
  const { why } = await getHome();
  return (
    <section className="band bg-white" aria-labelledby="why-title">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Why Skills Hub</Eyebrow>
          <h2 id="why-title" className="t-h2 mt-5">
            <WordsReveal text={why.title} onView />
          </h2>
          <p className="t-lead mt-5 max-w-[36ch] text-charcoal">{why.lead}</p>
          <Reveal className="mt-9 hidden lg:block" from="scale">
            <Photo image={why.image} sizes="30vw" className="aspect-[4/3] max-w-md rounded-[2rem]" />
          </Reveal>
        </div>

        <Stagger list gap={0.07} className="grid gap-4 sm:grid-cols-2">
          {why.reasons.map((reason, index) => {
            const Icon = reasonIcons[index % reasonIcons.length] ?? UserRoundCheck;
            return (
              <StaggerItem list key={reason.title} className="h-full">
                <Spotlight
                  color="rgba(14, 119, 234, 0.13)"
                  className="group h-full rounded-3xl border border-line bg-chalk p-7 transition-[border-color,background-color,translate,box-shadow] duration-500 ease-out-quint hover:-translate-y-1.5 hover:border-azure/35 hover:bg-white hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="relative">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-azure-deep shadow-[var(--shadow-card)] transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:-rotate-6 group-hover:bg-azure-deep group-hover:text-white">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="t-h3 mt-6">{reason.title}</h3>
                    <p className="mt-2.5 text-charcoal">{reason.text}</p>
                  </div>
                </Spotlight>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

// ── Student stories ─────────────────────────────────────────────────────────

interface StoriesProps {
  testimonials: Testimonial[];
  programTitles: Record<string, string>;
}

function Story({ story, programTitle, placeholder }: { story: Testimonial; programTitle: string; placeholder?: boolean }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-3xl p-7 md:p-8",
        placeholder ? "border-2 border-dashed border-ink/15 bg-chalk/60 text-mute" : "card",
      )}
    >
      <span aria-hidden className={cn("font-display text-[4rem] leading-[0.6]", placeholder ? "text-ink/15" : "text-azure")}>
        “
      </span>
      <blockquote className="t-lead mt-4 flex-1">
        <p>{story.quote}</p>
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-5">
        {story.photo ? (
          <Photo image={story.photo} sizes="56px" className="size-14 flex-none rounded-full" />
        ) : (
          <span aria-hidden className="size-14 flex-none rounded-full bg-chalk-deep" />
        )}
        <div>
          <p className="t-h4">{story.studentName}</p>
          <p className="text-[0.875rem] text-mute">{programTitle}</p>
          {story.achievement ? <p className="t-small mt-1 text-charcoal">{story.achievement}</p> : null}
          {story.videoUrl ? (
            <a href={story.videoUrl} target="_blank" rel="noopener noreferrer" className="link t-small mt-1.5 inline-block font-semibold">
              Watch {story.studentName}&rsquo;s story
            </a>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Publishes real stories only. With none on file it is hidden on the live
 * site; in demo mode it shows the layout with unmistakable placeholders.
 */
export async function Stories({ testimonials, programTitles }: StoriesProps) {
  const { stories } = await getHome();
  const isPreview = testimonials.length === 0;
  if (isPreview && site.contentMode !== "demo") return null;

  const placeholder: Testimonial = {
    id: "placeholder",
    studentName: storiesPlaceholder.name,
    programId: "",
    quote: storiesPlaceholder.quote,
    achievement: storiesPlaceholder.achievement,
    consentOnFile: false,
  };
  const items = isPreview ? [placeholder, placeholder, placeholder] : testimonials;

  return (
    <section className="band bg-white" aria-labelledby="stories-title">
      <div className="shell">
        <SectionHead id="stories-title" eyebrow="Learners" title={stories.title} lead={stories.lead} />
        {isPreview ? (
          <p className="mt-6 flex max-w-3xl items-start gap-3 text-charcoal">
            <Tag tone="demo" className="mt-0.5 flex-none">
              {t.demo.tag}
            </Tag>
            {storiesPlaceholder.note}
          </p>
        ) : null}
        <Stagger list className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((story, index) => (
            <StaggerItem list key={`${story.id}-${index}`} className="h-full">
              <Story
                story={story}
                placeholder={isPreview}
                programTitle={isPreview ? storiesPlaceholder.program : (programTitles[story.programId] ?? "")}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ── Admissions call to action ───────────────────────────────────────────────

export async function AdmissionsCta(props: { title?: string; lead?: string }) {
  const { admissions } = await getHome();
  const title = props.title ?? admissions.title;
  const lead = props.lead ?? admissions.lead;
  return (
    <section className="bg-white py-6 md:py-10" aria-labelledby="admissions-title">
      <div className="shell">
        <Reveal from="scale">
          <div className="on-dark surface-azure relative overflow-hidden rounded-[2.5rem] px-7 py-16 md:px-16 md:py-24">
            <TraceField layout="corner" color="#ffffff" className="opacity-60" />
            {/* The shield from the logo, enlarged until it becomes a pattern. */}
            <Image
              src="/brand/mark-white.png"
              alt=""
              width={696}
              height={800}
              sizes="(min-width: 768px) 40vw, 80vw"
              className="pointer-events-none absolute -end-[4%] top-1/2 h-[150%] w-auto max-w-none -translate-y-1/2 opacity-[0.1]"
            />
            <div className="relative">
              <h2 id="admissions-title" className="t-display max-w-[13ch] text-[clamp(2.6rem,6.4vw,5.5rem)]">
                <WordsReveal text={title} onView />
              </h2>
              <p className="t-lead mt-7 max-w-[48ch] text-white/85">{lead}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Magnetic className="max-sm:block">
                  <ButtonLink href="/programs" variant="light" size="lg" arrow className="max-sm:w-full max-sm:justify-between">
                    {t.actions.explorePrograms}
                  </ButtonLink>
                </Magnetic>
                <ButtonLink href="/contact" variant="outline-light" size="lg">
                  {t.actions.speakToAdvisor}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── FAQs ────────────────────────────────────────────────────────────────────

export async function FaqSection({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  const home = await getHome();
  const draft = faqs.some((faq) => faq.demo);
  return (
    <section className="band bg-white" aria-labelledby="faq-title">
      <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="t-h2 mt-5">
            <WordsReveal text={home.faq.title} onView />
          </h2>
          <p className="t-lead mt-5 max-w-[32ch] text-charcoal">{home.faq.lead}</p>
          <ButtonLink href="/contact" variant="dark" arrow className="mt-8">
            {t.actions.speakToAdvisor}
          </ButtonLink>
        </div>
        <Reveal>
          <FaqList items={faqs} group="home-faq" />
          {draft ? <p className="t-small mt-4 text-mute">{t.demo.draftAnswers}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}
