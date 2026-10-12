"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";
import { InstructorCard, type InstructorCardData } from "./InstructorCard";

export interface DirectoryInstructor extends InstructorCardData {
  expertise: string[];
  programs: string[];
  /** Subject areas, taken from the categories of the programs they teach. */
  areas: { slug: string; name: string }[];
}

interface InstructorDirectoryProps {
  instructors: DirectoryInstructor[];
  areas: { slug: string; name: string }[];
}

export function InstructorDirectory({ instructors, areas }: InstructorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return instructors.filter((instructor) => {
      if (area && !instructor.areas.some((entry) => entry.slug === area)) return false;
      if (!needle) return true;
      const haystack = [instructor.fullName, instructor.title, instructor.specialty, ...instructor.expertise, ...instructor.programs]
        .join(" ")
        .toLowerCase();
      return needle.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [instructors, query, area]);

  const clear = () => {
    setQuery("");
    setArea("");
  };

  return (
    <div>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="card grid gap-5 p-5 md:p-6 lg:grid-cols-[20rem_1fr] lg:items-end">
        <div>
          <label htmlFor="instructor-search" className="t-fact mb-1.5 block text-mute">
            {t.directory.searchInstructors}
          </label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute start-4 top-1/2 size-[1.125rem] -translate-y-1/2 text-mute" />
            <input
              id="instructor-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.directory.searchInstructorsPlaceholder}
              autoComplete="off"
              className="h-12 w-full rounded-full border-[1.5px] border-ink/15 bg-white pe-5 ps-11 text-[0.9375rem] focus:border-azure-deep focus:outline-none focus:ring-2 focus:ring-azure/30"
            />
          </div>
        </div>
        {areas.length > 1 ? (
          <fieldset className="min-w-0">
            <legend className="t-fact mb-2 text-mute">{t.directory.specialty}</legend>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
              {[{ slug: "", name: t.directory.all }, ...areas].map((entry) => {
                const selected = entry.slug === area;
                return (
                  <button
                    key={entry.slug || "all"}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setArea(entry.slug)}
                    className={cn(
                      "min-h-11 flex-none rounded-full border-[1.5px] px-4 text-[0.9375rem] font-medium transition-colors",
                      selected ? "border-azure-deep bg-azure-deep text-white" : "border-ink/30 bg-white text-ink hover:border-ink/15",
                    )}
                  >
                    {entry.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}
      </form>

      <p aria-live="polite" className="t-fact py-5 text-charcoal">
        {t.directory.instructorResults(results.length)}
      </p>

      <h2 className="sr-only">{t.nav.instructors}</h2>
      {results.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((instructor) => (
            <li key={instructor.id}>
              <InstructorCard instructor={instructor} programs={instructor.programs} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl border border-azure/25 bg-chalk p-8 md:p-12">
          <h3 className="t-h3">{t.directory.emptyInstructorsTitle}</h3>
          <p className="mt-3 text-charcoal">{t.directory.emptyInstructorsBody}</p>
          <Button variant="outline" className="mt-6" onClick={clear}>
            {t.actions.clearFilters}
          </Button>
        </div>
      )}
    </div>
  );
}
