import { AdmissionsCta } from "@/components/home/HomeSections";
import { InstructorDirectory, type DirectoryInstructor } from "@/components/instructors/InstructorDirectory";
import { PageHero } from "@/components/shared/PageHero";
import { getCategories, getInstructors, getPageText, getPrograms } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export const metadata = pageMetadata({
  title: "Our Instructors",
  description:
    "Meet the instructors who teach at Skills Hub Academy: their subjects, experience and the programs they lead.",
  path: "/instructors",
});

export default async function InstructorsPage() {
  const [instructors, programs, categories, page] = await Promise.all([
    getInstructors(),
    getPrograms(),
    getCategories(),
    getPageText("instructors"),
  ]);

  const directory: DirectoryInstructor[] = instructors.map((instructor) => {
    const taught = programs.filter((program) => program.instructorIds.includes(instructor.id));
    const areaIds = new Set(taught.map((program) => program.categoryId));
    return {
      id: instructor.id,
      slug: instructor.slug,
      fullName: instructor.fullName,
      title: instructor.title,
      specialty: instructor.specialty,
      portrait: instructor.portrait,
      intro: instructor.intro,
      demo: instructor.demo,
      expertise: instructor.expertise,
      programs: taught.map((program) => program.title),
      areas: categories.filter((category) => areaIds.has(category.id)).map(({ slug, name }) => ({ slug, name })),
    };
  });

  const usedAreas = new Set(directory.flatMap((instructor) => instructor.areas.map((area) => area.slug)));
  const areas = categories.filter((category) => usedAreas.has(category.slug)).map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.instructors, path: "/instructors" },
        ]}
      />
      <section className="bg-white pb-24 pt-4 md:pb-32">
        <div className="shell">
          <InstructorDirectory instructors={directory} areas={areas} />
        </div>
      </section>
      <AdmissionsCta
        title={page.ctaTitle}
        lead={page.ctaLead}
      />
    </>
  );
}
