import Link from "next/link";
import { notFound } from "next/navigation";
import { AdmissionsCta } from "@/components/home/HomeSections";
import { CertificateSpecimen } from "@/components/shared/CertificateSpecimen";
import { FaqList } from "@/components/shared/FaqList";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/content/site";
import { getFaqs, getPrograms } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export const metadata = pageMetadata({
  title: "Certificates",
  description:
    "How Skills Hub Academy completion certificates work: what they record, how they are earned and which programs award one.",
  path: "/certificates",
});

export default async function CertificatesPage() {
  if (!site.services.certificates) notFound();
  const [programs, faqs] = await Promise.all([getPrograms(), getFaqs("certificates")]);
  const awarding = programs.filter((program) => program.certificate);
  const example = awarding[0];
  const { certificate } = site;

  const records = [
    "The learner's full name",
    "The program completed",
    "The date of award",
    `The issuer: ${certificate.issuedBy}`,
  ];

  return (
    <>
      <PageHero
        title="Certificates of completion"
        lead="A Skills Hub certificate is a record of a program you completed and the requirements you met to do so."
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.certificates, path: "/certificates" },
        ]}
      />

      <section className="band overflow-x-clip bg-white">
        <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="mx-auto w-full max-w-2xl bg-chalk p-5 md:p-10">
            <CertificateSpecimen programTitle={example?.title} />
            <p className="t-small mt-4 text-mute">Specimen for illustration. The final design may differ.</p>
          </div>
          <div>
            <h2 className="t-h2">What the certificate records</h2>
            <ul className="mt-6 space-y-3.5">
              {records.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span aria-hidden className="node" />
                  {item}
                </li>
              ))}
            </ul>
            {certificate.verification ? <p className="mt-6 max-w-[52ch] text-charcoal">{certificate.verification}</p> : null}
          </div>
        </div>
      </section>

      <section className="band bg-chalk">
        <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="t-h2">How you earn one</h2>
            <p className="t-lead mt-5 max-w-[48ch] text-charcoal">
              Each program page lists its own requirements. They usually combine attendance, practical work and a final
              project or assessment.
            </p>
            {example?.certificate ? (
              <div className="mt-8 bg-white p-6 md:p-8">
                <p className="t-fact text-mute">Example: {example.title}</p>
                <ul className="mt-4 space-y-3">
                  {example.certificate.requirements.map((requirement) => (
                    <li key={requirement} className="flex items-baseline gap-3">
                      <span aria-hidden className="node" />
                      {requirement}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div>
            <h2 className="t-h2">What it is, and what it is not</h2>
            <div className="mt-5 max-w-[52ch] space-y-4 text-charcoal">
              <p>
                The certificate is issued by {certificate.issuedBy} and confirms that you completed one of its programs. You
                can share it with employers as evidence of the training you have done.
              </p>
              {/* Deliberately plain: no accreditation or equivalence is claimed without verified information. */}
              <p>
                It is a certificate of completion from the academy. It is not a degree, a professional licence or a
                qualification awarded by another body. If a program ever leads to an external qualification, that will be
                stated clearly on its page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {awarding.length > 0 ? (
        <section className="band bg-white" aria-labelledby="awarding-title">
          <div className="shell">
            <h2 id="awarding-title" className="t-h2">
              Programs that award a certificate
            </h2>
            <ul className="mt-10 grid gap-x-12 border-t border-ink/15 md:grid-cols-2">
              {awarding.map((program) => (
                <li key={program.id} className="border-b border-line">
                  <Link href={`/programs/${program.slug}`} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                    <span className="t-h4 transition-colors group-hover:text-azure-deep">{program.title}</span>
                    <span className="t-fact flex-none text-mute">{program.certificate?.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="band-tight bg-chalk" aria-labelledby="cert-faq-title">
          <div className="shell"><div className="max-w-4xl [--color-line:var(--color-chalk-deep)]">
            <h2 id="cert-faq-title" className="t-h2">
              Common questions
            </h2>
            <div className="mt-8">
              <FaqList items={faqs} group="cert-faq" />
            </div>
          </div></div>
        </section>
      ) : null}

      <AdmissionsCta />
    </>
  );
}
