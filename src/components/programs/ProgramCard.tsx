import { ArrowUpRight, Clock, Signal } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { DemoTag, Tag } from "@/components/ui/Tag";
import type { ProgramSummary } from "@/lib/content";
import { t } from "@/i18n";

interface ProgramCardProps {
  program: ProgramSummary;
  /** `sizes` hint for the cover image. */
  sizes?: string;
  priority?: boolean;
}

const labelTone = { featured: "charcoal", new: "azure", upcoming: "white" } as const;

/**
 * What a program is, at a glance. Dates and fees are deliberately absent:
 * they live on the Booking page.
 *
 * Plain markup with no hooks, so it renders on the server and inside the
 * client-side directory alike.
 */
export function ProgramCard({
  program,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw",
  priority,
}: ProgramCardProps) {
  const duration = program.weeks > 1 ? t.program.weeks(program.weeks) : `${program.hours} hours`;

  return (
    <article className="card group relative flex h-full flex-col p-3 transition-[translate,box-shadow,border-color] duration-500 ease-out-quint hover:-translate-y-2 hover:border-azure/30 hover:shadow-[var(--shadow-lift)]">
      <div className="relative">
        <Photo
          image={program.thumbnail}
          alt=""
          sizes={sizes}
          priority={priority}
          className="aspect-[16/11] rounded-2xl"
          imageClassName="transition-transform duration-[900ms] ease-out-quint group-hover:scale-[1.07]"
        />
        <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">
          {program.labels.map((label) => (
            <Tag key={label} tone={labelTone[label]}>
              {t.labels[label]}
            </Tag>
          ))}
          <DemoTag show={program.demo} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="text-[0.8125rem] font-semibold text-azure-deep">{program.category.name}</p>
        <h3 className="t-h3 mt-1.5">
          <Link href={program.href} className="transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-azure-deep">
            {program.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[0.9688rem] text-charcoal">{program.summary}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <dl className="flex flex-wrap gap-1.5 text-[0.8125rem] font-semibold text-ink">
            <div className="flex items-center gap-1.5 rounded-full bg-chalk px-3 py-1.5">
              <dt>
                <Signal aria-hidden className="size-3.5 text-azure-deep" />
                <span className="sr-only">{t.program.level}</span>
              </dt>
              <dd>{t.levels[program.level]}</dd>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-chalk px-3 py-1.5">
              <dt>
                <Clock aria-hidden className="size-3.5 text-azure-deep" />
                <span className="sr-only">{t.program.duration}</span>
              </dt>
              <dd>{duration}</dd>
            </div>
          </dl>
          <span
            aria-hidden
            className="flex size-11 flex-none items-center justify-center rounded-full bg-chalk text-ink transition-[background-color,color,rotate] duration-500 ease-out-quint group-hover:rotate-45 group-hover:bg-azure-deep group-hover:text-white rtl:-scale-x-100"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
