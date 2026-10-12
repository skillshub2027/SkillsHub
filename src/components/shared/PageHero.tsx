import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Parallax, WordsReveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/Photo";
import { TraceField } from "@/components/ui/TraceField";
import type { ImageRef } from "@/content/types";
import { cn } from "@/lib/cn";

export interface Crumb {
  name: string;
  path: string;
}

interface PageHeroProps {
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  image?: ImageRef;
  /** Small line above the title, e.g. a category. */
  kicker?: ReactNode;
  children?: ReactNode;
  /** Legacy prop from the first design; accepted and ignored. */
  tone?: "white" | "chalk";
}

export function Breadcrumbs({ crumbs, className, tone = "dark" }: { crumbs: Crumb[]; className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-[0.875rem] font-semibold", dark ? "text-white/60" : "text-mute")}>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link href={crumb.path} className={cn("flex min-h-10 items-center transition-colors", dark ? "hover:text-white" : "hover:text-azure-deep")}>
                    {crumb.name}
                  </Link>
                  <ChevronRight aria-hidden className="size-3.5 rtl:rotate-180" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/**
 * The opening of every inner page: a dark stage with the circuit traces
 * running behind the title. The page's first light section rises over its
 * lower edge on a rounded corner.
 */
export function PageHero({ title, lead, crumbs, image, kicker, children }: PageHeroProps) {
  return (
    <section className="on-dark surface-night relative overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <TraceField layout={image ? "band" : "corner"} className="opacity-70" />
      <div
        className={cn(
          "shell relative grid gap-x-14 gap-y-12 pb-20 pt-32 md:pb-28 md:pt-40",
          image && "lg:grid-cols-[1.15fr_1fr] lg:items-center",
        )}
      >
        <div className="max-w-3xl">
          {crumbs ? <Breadcrumbs crumbs={crumbs} className="rise-in mb-7" /> : null}
          {kicker ? (
            <div className="rise-in mb-4" style={delay(0.05)}>
              {kicker}
            </div>
          ) : null}
          <h1 className="t-h1">
            <WordsReveal text={title} delay={0.1} />
          </h1>
          {lead ? (
            <p className="t-lead rise-in mt-6 max-w-[56ch] text-white/75" style={delay(0.45)}>
              {lead}
            </p>
          ) : null}
          {children ? (
            <div className="rise-in mt-9" style={delay(0.55)}>
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <Parallax distance={28} className="panel-in" >
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-azure/25 blur-2xl" />
              <Photo
                image={image}
                priority
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="aspect-[4/3] rounded-[2rem] ring-1 ring-white/15 lg:aspect-[5/4]"
              />
            </div>
          </Parallax>
        ) : null}
      </div>
      {/* The next section's rounded shoulders. */}
      <div aria-hidden className="relative h-8 rounded-t-[2rem] bg-white md:h-10 md:rounded-t-[2.5rem]" />
    </section>
  );
}
