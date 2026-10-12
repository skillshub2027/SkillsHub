"use client";

import { Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/ui/Button";
import type { Level } from "@/content/types";
import type { ProgramSummary } from "@/lib/content";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";
import { ProgramCard } from "./ProgramCard";

interface ProgramDirectoryProps {
  programs: ProgramSummary[];
  categories: { slug: string; name: string }[];
  levels: Level[];
}

type Sort = "featured" | "shortest" | "az";
const sorts: Sort[] = ["featured", "shortest", "az"];
const sortLabels: Record<Sort, string> = {
  featured: t.directory.sortFeatured,
  shortest: t.directory.sortShortest,
  az: t.directory.sortAZ,
};

const selectClass =
  "h-12 w-full rounded-full border-[1.5px] border-ink/15 bg-white px-5 pe-9 text-[0.9375rem] font-medium focus:border-azure-deep focus:outline-none focus:ring-2 focus:ring-azure/30";

/**
 * Search, filters and sorting for the catalogue. The state lives in the URL
 * (?q=&category=&level=&sort=), so a filtered view can be shared or
 * bookmarked and the back button behaves.
 */
export function ProgramDirectory({ programs, categories, levels }: ProgramDirectoryProps) {
  const params = useSearchParams();

  const query = params.get("q") ?? "";
  const category = categories.some((entry) => entry.slug === params.get("category")) ? params.get("category")! : "";
  const level = levels.includes(params.get("level") as Level) ? (params.get("level") as Level) : "";
  const sort = sorts.includes(params.get("sort") as Sort) ? (params.get("sort") as Sort) : "featured";

  const update = useCallback(
    (changes: Record<string, string>) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(changes)) {
        if (value && !(key === "sort" && value === "featured")) next.set(key, value);
        else next.delete(key);
      }
      const search = next.toString();
      window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
    },
    [params],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = programs.filter((program) => {
      if (category && program.category.slug !== category) return false;
      if (level && program.level !== level) return false;
      if (!needle) return true;
      const haystack = [program.title, program.summary, program.category.name, ...program.instructors.map((i) => i.name)]
        .join(" ")
        .toLowerCase();
      return needle.split(/\s+/).every((word) => haystack.includes(word));
    });

    const byTitle = (a: ProgramSummary, b: ProgramSummary) => a.title.localeCompare(b.title);
    switch (sort) {
      case "az":
        return filtered.sort(byTitle);
      case "shortest":
        return filtered.sort((a, b) => a.hours - b.hours || byTitle(a, b));
      default:
        return filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || byTitle(a, b));
    }
  }, [programs, query, category, level, sort]);

  const filtersActive = Boolean(query || category || level);
  const clear = () => update({ q: "", category: "", level: "" });

  return (
    <div>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="card p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]">
          <div>
            <label htmlFor="program-search" className="t-fact mb-1.5 block text-mute">
              {t.directory.searchPrograms}
            </label>
            <div className="relative">
              <Search aria-hidden className="pointer-events-none absolute start-4 top-1/2 size-[1.125rem] -translate-y-1/2 text-mute" />
              <input
                id="program-search"
                type="search"
                value={query}
                onChange={(event) => update({ q: event.target.value })}
                placeholder={t.directory.searchProgramsPlaceholder}
                autoComplete="off"
                className={cn(selectClass, "ps-11 font-normal")}
              />
            </div>
          </div>
          <div>
            <label htmlFor="program-level" className="t-fact mb-1.5 block text-mute">
              {t.directory.level}
            </label>
            <select id="program-level" value={level} onChange={(event) => update({ level: event.target.value })} className={selectClass}>
              <option value="">{t.directory.allLevels}</option>
              {levels.map((option) => (
                <option key={option} value={option}>
                  {t.levels[option]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="program-sort" className="t-fact mb-1.5 block text-mute">
              {t.directory.sort}
            </label>
            <select id="program-sort" value={sort} onChange={(event) => update({ sort: event.target.value })} className={selectClass}>
              {sorts.map((option) => (
                <option key={option} value={option}>
                  {sortLabels[option]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="mt-5 min-w-0">
          <legend className="t-fact mb-2 text-mute">{t.directory.category}</legend>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
            {[{ slug: "", name: t.directory.allCategories }, ...categories].map((entry) => {
              const selected = entry.slug === category;
              return (
                <button
                  key={entry.slug || "all"}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => update({ category: entry.slug })}
                  className={cn(
                    "min-h-11 flex-none rounded-full border-[1.5px] px-4 text-[0.9375rem] font-medium transition-colors",
                    selected ? "border-azure-deep bg-azure-deep text-white" : "border-ink/15 bg-white text-ink hover:border-ink/50",
                  )}
                >
                  {entry.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      </form>

      <div className="flex min-h-14 items-center justify-between gap-4 py-3">
        <p aria-live="polite" className="t-fact text-charcoal">
          {t.directory.results(results.length)}
        </p>
        {filtersActive ? (
          <button type="button" onClick={clear} className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
            <X aria-hidden className="size-4" />
            {t.actions.clearFilters}
          </button>
        ) : null}
      </div>

      <h2 className="sr-only">{t.nav.allPrograms}</h2>
      {results.length > 0 ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((program, index) => (
            <li key={program.id}>
              <ProgramCard program={program} priority={index < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-3xl border border-azure/25 bg-chalk p-8 md:p-12">
          <h3 className="t-h3">{t.directory.emptyTitle}</h3>
          <p className="mt-3 max-w-[50ch] text-charcoal">{t.directory.emptyBody}</p>
          <Button variant="outline" className="mt-6" onClick={clear}>
            {t.actions.clearFilters}
          </Button>
        </div>
      )}
    </div>
  );
}
