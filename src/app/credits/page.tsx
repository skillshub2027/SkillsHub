import { PageHero } from "@/components/shared/PageHero";
import { mediaCredits } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/i18n";

export const metadata = pageMetadata({
  title: "Photo Credits",
  description: "Credits and licences for the photography used on the Skills Hub Academy website.",
  path: "/credits",
});

/**
 * Lists every stock photo from src/content/media.json. Photos under a Creative
 * Commons Attribution licence must stay credited here for as long as they are used.
 */
export default function CreditsPage() {
  const required = mediaCredits.filter((entry) => entry.attributionRequired);
  const others = mediaCredits.filter((entry) => !entry.attributionRequired);

  return (
    <>
      <PageHero
        title="Photo credits"
        lead="The photographs on this site are temporary stock images, used under the licences listed below until they are replaced with photography of the academy itself."
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: "Photo Credits", path: "/credits" },
        ]}
      />
      <article className="bg-white pb-24 pt-6 md:pb-32">
        <div className="shell">
          <div className="max-w-4xl">
            {required.length > 0 ? (
              <section>
                <h2 className="t-h3">Used under Creative Commons Attribution</h2>
                <ul className="mt-5 grid gap-3">
                  {required.map((entry) => (
                    <li key={entry.file} className="rounded-2xl bg-chalk p-5">
                      <p className="font-semibold">{entry.description}</p>
                      <p className="t-small mt-1 text-charcoal">
                        Photo by{" "}
                        <a href={entry.url} target="_blank" rel="noopener noreferrer" className="link">
                          {entry.photographer}
                        </a>{" "}
                        ({entry.source}), licensed under{" "}
                        <a href={entry.licenseUrl} target="_blank" rel="noopener noreferrer" className="link">
                          {entry.license}
                        </a>
                        {entry.modified ? ` (${entry.modified}).` : "."}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-14">
              <h2 className="t-h3">Other photographs</h2>
              <ul className="t-small mt-5 grid gap-x-10 border-t border-line sm:grid-cols-2">
                {others.map((entry) => (
                  <li key={entry.file} className="border-b border-line py-3">
                    <a href={entry.url} target="_blank" rel="noopener noreferrer" className="link">
                      {entry.photographer}
                    </a>
                    <span className="text-mute">
                      {" "}
                      via {entry.source}, {entry.license}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
