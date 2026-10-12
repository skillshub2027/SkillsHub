import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Tag } from "@/components/ui/Tag";
import { legalStatus, type LegalSection } from "@/content/pages/legal";
import { site } from "@/content/site";
import { t } from "@/i18n";

interface LegalPageProps {
  title: string;
  path: string;
  sections: LegalSection[];
}

export function LegalPage({ title, path, sections }: LegalPageProps) {
  return (
    <>
      <PageHero
        title={title}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: title, path },
        ]}
      />
      <article className="bg-white pb-24 pt-6 md:pb-32">
        <div className="shell">
          <div className="max-w-3xl">
            {site.contentMode === "demo" ? (
              <p className="mb-10 flex items-start gap-3 rounded-2xl bg-chalk p-5 text-charcoal">
                <Tag tone="demo" className="mt-0.5 flex-none">
                  Draft
                </Tag>
                {legalStatus}
              </p>
            ) : null}

            <div className="space-y-10">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="t-h3">{section.heading}</h2>
                  <div className="mt-3 max-w-[68ch] space-y-4 text-charcoal">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-14 border-t border-line pt-6 text-charcoal">
              Questions about this page?{" "}
              <Link href="/contact" className="link font-semibold">
                Contact the academy
              </Link>
              .
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
