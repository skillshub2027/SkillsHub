/** Server-side: checks an edited section against its description and saves it. */
import { sectionList, type SectionKey, type Sections } from "@/content/sections";
import { getSection, saveSection } from "@/lib/store";
import { conform, getIn, setIn, type Option, type Refs } from "./fields";
import { specs } from "./specs";

export const sectionBySlug = (slug: string) => sectionList.find((section) => section.slug === slug);

/** The lists that choice fields draw on, as they currently stand in the store. */
export function currentRefs(): Refs {
  const { categories, programs } = getSection("programs");
  const { instructors } = getSection("instructors");
  return {
    categories: categories.map((entry) => ({ value: entry.id, label: entry.name })),
    programs: programs.map((entry) => ({ value: entry.id, label: entry.title })),
    instructors: instructors.map((entry) => ({ value: entry.id, label: entry.fullName })),
  };
}

/** Options taken from the submitted data itself, so a category added in this save can be chosen in this save. */
function optionsFrom(list: unknown, labelKey: string): Option[] {
  if (!Array.isArray(list)) return [];
  return list
    .filter((entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === "object")
    .filter((entry) => typeof entry.id === "string" && entry.id)
    .map((entry) => ({ value: entry.id as string, label: String(entry[labelKey] ?? entry.id) }));
}

export function checkAndSave<K extends SectionKey>(key: K, input: unknown): { ok: true } | { ok: false; problems: string[] } {
  const refs = currentRefs();
  if (key === "programs") {
    refs.categories = optionsFrom(getIn(input, ["categories"]), "name");
    refs.programs = optionsFrom(getIn(input, ["programs"]), "title");
  }
  if (key === "instructors") refs.instructors = optionsFrom(getIn(input, ["instructors"]), "fullName");

  const problems: string[] = [];
  let value: unknown = {};
  for (const panel of specs[key]) {
    value = setIn(value, panel.path, conform(panel.field, getIn(input, panel.path), refs, "", problems));
  }

  if (problems.length > 0) return { ok: false, problems: [...new Set(problems)].slice(0, 30) };
  saveSection(key, value as Sections[K]);
  return { ok: true };
}
