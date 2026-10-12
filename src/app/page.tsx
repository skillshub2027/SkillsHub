import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { AdmissionsCta, Categories, FaqSection, Stories, WhyUs } from "@/components/home/HomeSections";
import { faqJsonLd } from "@/components/shared/FaqList";
import { JsonLd } from "@/components/shared/JsonLd";
import { site } from "@/content/site";
import { getCategoriesWithCounts, getFaqs, getInstructors, getPrograms, getTestimonials } from "@/lib/content";

/**
 * The homepage carries only what has no page of its own. Programs, kids
 * coding, instructors, the campus, booking and contact each live on
 * their own page and are reached from the menu.
 */
export default async function HomePage() {
  const [programs, categories, instructors, testimonials, faqs] = await Promise.all([
    getPrograms(),
    getCategoriesWithCounts(),
    getInstructors(),
    getTestimonials(),
    getFaqs(),
  ]);
  const homeFaqs = faqs.slice(0, 6);
  const activeCategories = categories.filter((category) => category.programCount > 0);

  return (
    <>
      <Hero
        programCount={programs.length}
        categoryNames={activeCategories.map((category) => category.name)}
        instructorCount={instructors.length}
      />
      <WhyUs />
      <Categories categories={activeCategories} />
      <Experience />
      <Stories
        testimonials={testimonials}
        programTitles={Object.fromEntries(programs.map((program) => [program.id, program.title]))}
      />
      <AdmissionsCta />
      <FaqSection faqs={homeFaqs} />
      {/* FAQ answers are drafts in demo mode, so they are not marked up for search engines yet. */}
      <JsonLd data={site.contentMode === "live" ? faqJsonLd(homeFaqs) : null} />
    </>
  );
}
