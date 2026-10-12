import { Armchair, BookOpen, Coffee, DoorOpen, Laptop, Presentation, Users, Wifi, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { GalleryGrid } from "@/components/shared/GalleryGrid";
import { PageHero } from "@/components/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, ScrollWords, Spotlight, Stagger, StaggerItem, WordsReveal } from "@/components/ui/motion";
import { Eyebrow, Tag } from "@/components/ui/Tag";
import { TraceField } from "@/components/ui/TraceField";
import type { FacilityIcon } from "@/content/pages/campus";
import { site } from "@/content/site";
import { getCampus, getContact } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export async function generateMetadata() {
  const { content } = await getCampus();
  return pageMetadata({
    title: "Campus",
    description:
      "The Skills Hub Academy campus: bright, fully equipped classrooms, a coffee corner and a lounge. Every class is taught here, in person.",
    path: "/campus",
    image: content.image.src,
  });
}

const icons: Record<FacilityIcon, LucideIcon> = {
  classroom: Presentation,
  computer: Laptop,
  coffee: Coffee,
  lounge: Armchair,
  library: BookOpen,
  projects: Users,
  wifi: Wifi,
  accessible: DoorOpen,
};

/** The place itself: what it is like to be here, and what you will find. */
export default async function CampusPage() {
  const [{ content, gallery }, contact] = await Promise.all([getCampus(), getContact()]);

  return (
    <>
      <PageHero
        title={content.title}
        lead={content.lead}
        image={content.image}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.campus, path: "/campus" },
        ]}
      />

      {/* The idea of the place, lit word by word as it is scrolled. */}
      <section className="bg-white pb-20 pt-10 md:pb-28 md:pt-16" aria-labelledby="intro-title">
        <div className="shell">
          <Eyebrow>{content.introTitle}</Eyebrow>
          <h2 id="intro-title" className="sr-only">
            {content.introTitle}
          </h2>
          <ScrollWords
            text={content.introText}
            className="mt-7 max-w-[30ch] font-display text-[clamp(1.75rem,3.9vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] lg:max-w-[34ch]"
          />
        </div>
      </section>

      {/* Facilities */}
      <section className="band bg-chalk" aria-labelledby="facilities-title">
        <div className="shell">
          <h2 id="facilities-title" className="t-h2">
            <WordsReveal text={content.facilitiesTitle} onView />
          </h2>
          <Stagger list gap={0.07} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.facilities.map((facility) => {
              const Icon = icons[facility.icon as FacilityIcon] ?? Presentation;
              return (
                <StaggerItem list key={facility.title} className="h-full">
                  <Spotlight
                    color="rgba(14, 119, 234, 0.13)"
                    className="card group h-full p-7 transition-[translate,box-shadow,border-color] duration-500 ease-out-quint hover:-translate-y-2 hover:border-azure/30 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="relative">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-sky text-azure-deep transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:-rotate-6 group-hover:bg-azure-deep group-hover:text-white">
                        <Icon aria-hidden className="size-6" />
                      </span>
                      <h3 className="t-h3 mt-6">{facility.title}</h3>
                      <p className="mt-2.5 text-charcoal">{facility.text}</p>
                    </div>
                  </Spotlight>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 ? (
        <section className="band bg-white" aria-labelledby="gallery-title">
          <div className="shell">
            <h2 id="gallery-title" className="t-h2">
              <WordsReveal text={content.galleryTitle} onView />
            </h2>
            {site.contentMode === "demo" ? (
              <p className="mt-5 flex max-w-3xl items-start gap-3 text-charcoal">
                <Tag tone="demo" className="mt-0.5 flex-none">
                  {t.demo.tag}
                </Tag>
                These are temporary stock photographs. Replace them with photos of the academy in the admin, under Campus.
              </p>
            ) : null}
            <GalleryGrid images={gallery} className="mt-10" />
          </div>
        </section>
      ) : null}

      {/* Visit */}
      <section className="bg-white pb-10" aria-labelledby="visit-title">
        <div className="shell">
          <Reveal from="scale">
            <div className="on-dark surface-azure relative overflow-hidden rounded-[2.5rem] px-7 py-14 md:px-16 md:py-20">
              <TraceField layout="corner" color="#ffffff" className="opacity-60" />
              <Image
                src="/brand/mark-white.png"
                alt=""
                width={696}
                height={800}
                sizes="(min-width: 768px) 40vw, 80vw"
                className="pointer-events-none absolute -end-[4%] top-1/2 h-[150%] w-auto max-w-none -translate-y-1/2 opacity-[0.1]"
              />
              <div className="relative grid gap-x-16 gap-y-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div>
                  <h2 id="visit-title" className="t-h1 max-w-[16ch]">
                    <WordsReveal text={content.visitTitle} onView />
                  </h2>
                  <p className="t-lead mt-6 max-w-[48ch] text-white/85">{content.visitText}</p>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href="/contact" variant="light" size="lg" arrow>
                      Arrange a visit
                    </ButtonLink>
                    <ButtonLink href="/booking" variant="outline-light" size="lg">
                      {t.actions.bookPlace}
                    </ButtonLink>
                  </div>
                </div>
                {/* Shown only once the address or hours have been entered under Contact. */}
                {contact.address || contact.openingHours ? (
                  <dl className="glass space-y-4 p-6">
                    {contact.address ? (
                      <div>
                        <dt className="text-[0.8125rem] font-semibold text-white/70">Find us</dt>
                        <dd className="mt-1 font-display text-[1.0625rem] font-semibold leading-snug">
                          {contact.address.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ) : null}
                    {contact.openingHours ? (
                      <div>
                        <dt className="text-[0.8125rem] font-semibold text-white/70">Open</dt>
                        <dd className="mt-1 font-display text-[1.0625rem] font-semibold leading-snug">
                          {contact.openingHours.map((entry) => (
                            <span key={entry.days} className="block">
                              {entry.days}: {entry.hours}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
