import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DemoTag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import type { Instructor } from "@/content/types";
import { t } from "@/i18n";

export type InstructorCardData = Pick<
  Instructor,
  "id" | "slug" | "fullName" | "title" | "specialty" | "portrait" | "intro" | "demo"
>;

interface InstructorCardProps {
  instructor: InstructorCardData;
  /** Titles of the programs they teach, shown in the directory. */
  programs?: string[];
  sizes?: string;
  showIntro?: boolean;
  /** For tight grids (two across on phones): smaller type, and the specialty chip appears only from tablet up. */
  compact?: boolean;
}

/**
 * The portrait is the card. Name and role sit on a dark fade at its foot, and
 * the specialty slides up into view on hover or keyboard focus.
 */
export function InstructorCard({
  instructor,
  programs,
  sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw",
  showIntro = true,
  compact,
}: InstructorCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="on-dark relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink shadow-[var(--shadow-card)] transition-[translate,box-shadow] duration-500 ease-out-quint group-hover:-translate-y-2 group-hover:shadow-[var(--shadow-lift)]">
        <Image
          src={instructor.portrait.src}
          alt={`Portrait of ${instructor.fullName}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-out-quint group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/35 via-40% to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-azure-deep/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-azure-deep/35" />
        <DemoTag show={instructor.demo} className="absolute start-3 top-3" />
        <span
          aria-hidden
          className="absolute end-3 top-3 flex size-11 -translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,translate] duration-500 ease-out-quint group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 rtl:-scale-x-100"
        >
          <ArrowUpRight className="size-5" />
        </span>

        <div className={cn("absolute inset-x-0 bottom-0 text-white", compact ? "p-3.5 sm:p-5" : "p-5")}>
          <h3 className={cn("t-h3", compact && "max-sm:text-[1.0625rem]")}>
            <Link href={`/instructors/${instructor.slug}`} className="after:absolute after:inset-0">
              {instructor.fullName}
            </Link>
          </h3>
          <p className={cn("mt-1 text-[0.9375rem] text-white/85", compact && "max-sm:line-clamp-2 max-sm:text-[0.8125rem] max-sm:leading-snug")}>{instructor.title}</p>
          {/* Opens on hover: the grid row animates from zero to its natural height. */}
          <div className={cn("grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out-quint group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] max-lg:grid-rows-[1fr]", compact && "max-sm:hidden")}>
            <p className="overflow-hidden">
              <span className="mt-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-[0.8125rem] font-semibold backdrop-blur-sm">
                {instructor.specialty}
              </span>
            </p>
          </div>
        </div>
      </div>

      {showIntro || (programs && programs.length > 0) ? (
        <div className="px-1 pt-4">
          {showIntro ? <p className="t-small text-charcoal">{instructor.intro}</p> : null}
          {programs && programs.length > 0 ? (
            <p className="t-small mt-3 text-mute">
              {t.footer.programs}: <span className="font-semibold text-ink">{programs.join(", ")}</span>
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
