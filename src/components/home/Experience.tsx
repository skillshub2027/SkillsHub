import { StackCard } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getHome } from "@/lib/content";
import { cn } from "@/lib/cn";

// Each spread gets its own surface, so the stack reads as three distinct cards.
const surfaces = [
  { card: "on-dark surface-night", text: "text-white/75", rule: "border-white/15", ring: "ring-night" },
  { card: "bg-sky", text: "text-charcoal", rule: "border-azure/20", ring: "ring-sky" },
  { card: "on-dark surface-azure", text: "text-white/85", rule: "border-white/25", ring: "ring-azure-deep" },
];

/**
 * Three large cards that stack as you scroll: each one sticks near the top of
 * the screen and settles back while the next slides over it.
 */
export async function Experience() {
  const { experience } = await getHome();

  return (
    <section className="band bg-white" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHead id="experience-title" eyebrow="The learning experience" title={experience.title} lead={experience.lead} />

        <div className="mt-14 space-y-6 md:mt-20 lg:space-y-10">
          {experience.rows.map((row, index) => {
            const surface = surfaces[index % surfaces.length] ?? surfaces[0]!;
            const flipped = index % 2 === 1;
            return (
              <StackCard key={row.facets[0]?.title} index={index} total={experience.rows.length}>
                <article className={cn("grid gap-x-14 gap-y-10 overflow-hidden rounded-[2.5rem] p-5 md:p-8 lg:grid-cols-2 lg:items-center lg:p-10", surface.card)}>
                  <div className={cn("relative pb-[9%]", flipped ? "lg:order-last lg:ps-[9%]" : "lg:pe-[9%]")}>
                    <Photo image={row.large} sizes="(min-width: 1024px) 42vw, 92vw" className="aspect-[4/3] rounded-[1.75rem]" />
                    <Photo
                      image={row.small}
                      sizes="(min-width: 1024px) 15vw, 34vw"
                      className={cn("!absolute bottom-0 aspect-square w-[36%] rounded-3xl shadow-[var(--shadow-lift)] ring-8", surface.ring, flipped ? "start-0" : "end-0")}
                    />
                  </div>

                  <div className="px-2 pb-3 lg:px-0 lg:pb-0">
                    {row.facets.map((facet, facetIndex) => (
                      <div key={facet.title} className={cn(facetIndex > 0 && cn("mt-8 border-t pt-8", surface.rule))}>
                        <h3 className="t-h2 text-[clamp(1.6rem,2.6vw,2.4rem)]">{facet.title}</h3>
                        <p className={cn("t-lead mt-3 max-w-[44ch]", surface.text)}>{facet.text}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </StackCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
