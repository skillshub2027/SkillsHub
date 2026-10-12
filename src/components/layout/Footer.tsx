import Link from "next/link";
import { mainNav, secondaryNav } from "@/content/navigation";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { TraceField } from "@/components/ui/TraceField";
import { getCategoriesWithCounts, getContact, getSocial } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { t } from "@/i18n";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const linkClass =
  "inline-flex min-h-10 items-center text-white/70 transition-[color,translate] duration-300 hover:translate-x-1 hover:text-white rtl:hover:-translate-x-1";
const headingClass = "font-display text-[0.9375rem] font-semibold text-white";

export async function Footer() {
  const categories = (await getCategoriesWithCounts()).filter((category) => category.programCount > 0);
  const [{ email, phone, address, openingHours }, social] = await Promise.all([getContact(), getSocial()]);
  const hasContact = Boolean(email || phone || address);
  const whatsapp = whatsappUrl(t.whatsapp.general);

  return (
    <footer className="on-dark surface-night relative overflow-hidden">
      <TraceField layout="band" className="opacity-50" />
      <div className="shell relative pb-10 pt-16 md:pt-24">
        {/* The tagline from the logo, at full voice. */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between md:pb-20">
          <p className="t-h1 max-w-[14ch]">
            Skills that move you <span className="text-glow">forward.</span>
          </p>
          <ButtonLink href="/booking" size="lg" arrow className="self-start md:self-auto">
            {t.actions.bookPlace}
          </ButtonLink>
        </div>

        <div className="grid gap-x-10 gap-y-12 pt-14 md:grid-cols-2 md:pt-20 lg:grid-cols-[1.6fr_1fr_1.3fr_1.2fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label={`${t.nav.home}: ${site.name}`} className="inline-block">
              <Logo tone="white" className="h-14" />
            </Link>
            <p className="mt-6 text-white/70">{site.description}</p>
            <SocialLinks social={social} label={t.footer.follow} className="mt-7" />
          </div>

          <nav aria-label={t.footer.explore}>
            <h2 className={headingClass}>{t.footer.explore}</h2>
            <ul className="mt-4">
              {[...mainNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.programs}>
            <h2 className={headingClass}>{t.footer.programs}</h2>
            <ul className="mt-4">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/programs?category=${category.slug}`} className={linkClass}>
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/programs" className={`${linkClass} font-semibold !text-azure-bright`}>
                  {t.nav.allPrograms}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>{t.footer.contact}</h2>
            <div className="mt-4 space-y-3 text-white/70">
              {address ? (
                <address className="not-italic">
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              ) : null}
              {phone ? (
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={`${linkClass} block`}>
                  {phone}
                </a>
              ) : null}
              {email ? (
                <a href={`mailto:${email}`} className={`${linkClass} block break-all`}>
                  {email}
                </a>
              ) : null}
              {openingHours?.map((entry) => (
                <p key={entry.days}>
                  {entry.days}
                  <br />
                  {entry.hours}
                </p>
              ))}
              {!hasContact ? <p>{t.footer.contactPending}</p> : null}
              <p className="flex flex-col items-start">
                <Link href="/contact" className={`${linkClass} font-semibold !text-azure-bright`}>
                  {t.footer.sendEnquiry}
                </Link>
                {whatsapp ? (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${linkClass} font-semibold !text-azure-bright`}>
                    {t.actions.whatsapp}
                  </a>
                ) : null}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-[0.9375rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/privacy" className={linkClass}>
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                {t.footer.terms}
              </Link>
            </li>
            <li>
              <Link href="/credits" className={linkClass}>
                {t.footer.credits}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
