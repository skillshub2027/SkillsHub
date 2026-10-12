import { AdmissionsCta } from "@/components/home/HomeSections";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { getAbout } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export async function generateMetadata() {
  const about = await getAbout();
  return pageMetadata({
    title: "About Us",
    description:
      "Who Skills Hub Academy is, what it stands for and how it teaches: mission, vision, values and learning methodology.",
    path: "/about",
    image: about.hero.image.src,
  });
}

const prose = "t-lead max-w-[54ch] space-y-4 text-charcoal";

/**
 * Who the academy is and how it thinks. The people are on Instructors and the
 * place is on Campus, so neither is repeated here.
 */
export default async function AboutPage() {
  const about = await getAbout();

  return (
    <>
      <PageHero
        title={about.hero.title}
        lead={about.hero.lead}
        image={about.hero.image}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.about, path: "/about" },
        ]}
      />

      {/* Who we are */}
      <section className="bg-white pb-20 pt-10 md:pb-28 md:pt-16" aria-labelledby="who-title">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-2 lg:items-center">
          <Reveal from="left">
            <Photo image={about.who.image} sizes="(min-width: 1024px) 44vw, 92vw" className="aspect-[4/3] rounded-[2rem]" />
          </Reveal>
          <div>
            <h2 id="who-title" className="t-h2">
              {about.who.title}
            </h2>
            <div className={`${prose} mt-6`}>
              {about.who.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision: the two halves of the shield. */}
      <section aria-label="Mission and vision" className="bg-white pb-6">
        <div className="shell">
          <Reveal from="scale">
            <div className="on-dark grid overflow-hidden rounded-[2.5rem] md:grid-cols-2">
              <div className="surface-night p-8 md:p-14">
                <h2 className="text-[0.9375rem] font-semibold text-azure-bright">{about.mission.title}</h2>
                <p className="mt-4 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium leading-snug tracking-[-0.015em]">{about.mission.text}</p>
              </div>
              <div className="surface-azure p-8 md:p-14">
                <h2 className="text-[0.9375rem] font-semibold text-white/80">{about.vision.title}</h2>
                <p className="mt-4 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium leading-snug tracking-[-0.015em]">{about.vision.text}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="band bg-white" aria-labelledby="values-title">
        <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_2.2fr]">
          <h2 id="values-title" className="t-h2">
            {about.values.title}
          </h2>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {about.values.items.map((value) => (
              <StaggerItem key={value.title} className="h-full">
                <div className="h-full rounded-3xl bg-chalk p-6 transition-[translate,box-shadow,background-color] duration-500 ease-out-quint hover:-translate-y-1 hover:bg-white hover:shadow-[var(--shadow-lift)]">
                  <h3 className="t-h3 flex items-baseline gap-3">
                    <span aria-hidden className="node" />
                    {value.title}
                  </h3>
                  <p className="mt-2 ps-[1.45rem] text-charcoal">{value.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Educational philosophy */}
      <section className="band bg-chalk" aria-labelledby="philosophy-title">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 id="philosophy-title" className="t-h2">
              {about.philosophy.title}
            </h2>
            <div className={`${prose} mt-6`}>
              {about.philosophy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <Reveal from="right" className="mx-auto w-full max-w-md lg:max-w-none">
            <Photo image={about.philosophy.image} sizes="(min-width: 1024px) 36vw, 80vw" className="aspect-[4/5] rounded-[2rem]" />
          </Reveal>
        </div>
      </section>

      {/* Learning methodology: a real sequence, so the steps are numbered. */}
      <section className="band bg-white" aria-labelledby="method-title">
        <div className="shell">
          <h2 id="method-title" className="t-h2">
            {about.methodology.title}
          </h2>
          <p className="t-lead mt-4 max-w-[50ch] text-charcoal">{about.methodology.lead}</p>
          <Stagger list className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {about.methodology.steps.map((step, index) => (
              <StaggerItem list key={step.title} className="h-full">
                <div className="h-full rounded-3xl bg-chalk p-7">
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

      {/* Community */}
      <section className="band bg-chalk" aria-labelledby="community-title">
        <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-12 lg:items-center">
          <Reveal from="left" className="lg:col-span-7">
            <Photo image={about.community.image} sizes="(min-width: 1024px) 54vw, 92vw" className="aspect-[3/2] rounded-[2rem]" />
          </Reveal>
          <div className="lg:col-span-5">
            <h2 id="community-title" className="t-h2">
              {about.community.title}
            </h2>
            <div className="mt-6 max-w-[50ch] space-y-4 text-charcoal">
              {about.community.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
