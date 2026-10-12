import { Suspense } from "react";
import { AdmissionsCta } from "@/components/home/HomeSections";
import { ProgramDirectory } from "@/components/programs/ProgramDirectory";
import { PageHero } from "@/components/shared/PageHero";
import type { Level } from "@/content/types";
import { getCategoriesWithCounts, getPageText, getProgramSummaries } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: "Programs",
  description:
    "Browse Skills Hub Academy programs and workshops, all taught in person at the academy. Search by subject and level.",
  path: "/programs",
});

const levelOrder: Level[] = ["beginner", "intermediate", "advanced", "all-levels"];

export default async function ProgramsPage() {
  const [programs, categories, page] = await Promise.all([getProgramSummaries(), getCategoriesWithCounts(), getPageText("programs")]);
  const levels = levelOrder.filter((level) => programs.some((program) => program.level === level));

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.programs, path: "/programs" },
        ]}
      />
      <section className="bg-white pb-24 pt-4 md:pb-32">
        <div className="shell">
          {/* The directory reads its filters from the URL, which needs a Suspense boundary. */}
          <Suspense fallback={<p className="t-fact py-10 text-mute">Loading programs…</p>}>
            <ProgramDirectory
              programs={programs}
              categories={categories
                .filter((category) => category.programCount > 0)
                .map(({ slug, name }) => ({ slug, name }))}
              levels={levels}
            />
          </Suspense>
        </div>
      </section>
      <AdmissionsCta
        title={page.ctaTitle}
        lead={page.ctaLead}
      />
    </>
  );
}
