/**
 * The admin's form language.
 *
 * Each editable section is described once, as data, in `specs.ts`. The same
 * description drives the form in the browser and the checking of what comes
 * back on the server (`conform`), so the two can never drift apart.
 */

export interface Option {
  value: string;
  label: string;
}

/** Lists a choice field can draw its options from. */
export type RefName = "categories" | "instructors" | "programs";
export type Refs = Record<RefName, Option[]>;

interface Base {
  key: string;
  label: string;
  help?: string;
}

export type Field =
  | (Base & { type: "text" | "textarea" | "url" | "date"; required?: boolean; placeholder?: string })
  | (Base & { type: "number"; min?: number })
  | (Base & { type: "boolean" })
  /** Hidden, generated once and never changed: other entries point at it. */
  | (Base & { type: "id"; prefix: string })
  | (Base & { type: "slug" })
  | (Base & { type: "select"; options?: Option[]; ref?: RefName; emptyLabel?: string })
  | (Base & { type: "multi"; options?: Option[]; ref?: RefName })
  | (Base & { type: "image"; optional?: boolean })
  | (Base & { type: "strings"; itemLabel: string; long?: boolean })
  | (Base & { type: "group"; fields: Field[] })
  /** A group that can be switched off entirely (stored as null). */
  | (Base & { type: "optional"; fields: Field[]; onLabel: string })
  | (Base & { type: "list"; fields: Field[]; itemName: string; titleKey: string; unique?: string[] });

export interface Panel {
  label: string;
  /** Where this panel's value sits inside the section, e.g. ["content", "hero"]. */
  path: string[];
  field: Extract<Field, { type: "group" | "list" }>;
}

export interface ImageValue {
  src: string;
  alt: string;
}

const IMAGE_SRC = /^\/(images|media)\/[\w./-]+\.(jpe?g|png|webp|avif)$/i;
const MAX_TEXT = 20000;

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

export const newId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;

export function optionsFor(field: { options?: Option[]; ref?: RefName }, refs: Refs): Option[] {
  return field.ref ? refs[field.ref] : (field.options ?? []);
}

/** An empty value of the right shape, used when adding a list item or switching a group on. */
export function blank(field: Field, refs: Refs): unknown {
  switch (field.type) {
    case "text":
    case "textarea":
    case "url":
    case "date":
    case "slug":
      return "";
    case "number":
      return field.min ?? 0;
    case "boolean":
      return false;
    case "id":
      return newId(field.prefix);
    case "select":
      return field.emptyLabel !== undefined ? "" : (optionsFor(field, refs)[0]?.value ?? "");
    case "multi":
    case "strings":
    case "list":
      return [];
    case "image":
      return field.optional ? null : { src: "", alt: "" };
    case "group":
      return blankGroup(field.fields, refs);
    case "optional":
      return null;
  }
}

export function blankGroup(fields: Field[], refs: Refs): Record<string, unknown> {
  return Object.fromEntries(fields.map((field) => [field.key, blank(field, refs)]));
}

const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

/**
 * Coerces untrusted input into exactly the shape the field describes,
 * dropping anything unexpected and collecting human-readable problems.
 */
export function conform(field: Field, value: unknown, refs: Refs, where: string, problems: string[]): unknown {
  const at = where ? `${where} › ${field.label}` : field.label;

  switch (field.type) {
    case "text":
    case "textarea":
    case "url":
    case "date": {
      const text = (typeof value === "string" ? value : "").slice(0, MAX_TEXT).trim();
      if (field.required && !text) problems.push(`${at}: this cannot be empty.`);
      if (field.type === "url" && text && !/^https?:\/\//i.test(text)) problems.push(`${at}: start the address with https://`);
      if (field.type === "date" && text && !/^\d{4}-\d{2}-\d{2}$/.test(text)) problems.push(`${at}: choose a date.`);
      return text;
    }
    case "number": {
      const number = Number(value);
      return Number.isFinite(number) ? Math.max(field.min ?? 0, number) : (field.min ?? 0);
    }
    case "boolean":
      return value === true;
    case "id":
      return typeof value === "string" && /^[\w-]{1,80}$/.test(value) ? value : newId(field.prefix);
    case "slug": {
      const slug = slugify(typeof value === "string" ? value : "");
      if (!slug) problems.push(`${at}: enter a web address name (letters, numbers and hyphens).`);
      return slug;
    }
    case "select": {
      const options = optionsFor(field, refs);
      if (typeof value === "string" && options.some((option) => option.value === value)) return value;
      if (field.emptyLabel !== undefined) return "";
      problems.push(`${at}: choose one of the options.`);
      return options[0]?.value ?? "";
    }
    case "multi": {
      const allowed = new Set(optionsFor(field, refs).map((option) => option.value));
      return Array.isArray(value) ? [...new Set(value.filter((entry): entry is string => typeof entry === "string" && allowed.has(entry)))] : [];
    }
    case "image": {
      const image = asRecord(value);
      const src = typeof image.src === "string" ? image.src : "";
      const alt = (typeof image.alt === "string" ? image.alt : "").slice(0, 400).trim();
      if (IMAGE_SRC.test(src) && !src.includes("..")) return { src, alt };
      if (field.optional) return null;
      problems.push(`${at}: add a photo.`);
      return { src: "", alt };
    }
    case "strings":
      return Array.isArray(value)
        ? value
            .filter((entry): entry is string => typeof entry === "string")
            .map((entry) => entry.slice(0, MAX_TEXT).trim())
            .filter(Boolean)
        : [];
    case "group":
      return conformGroup(field.fields, value, refs, at, problems);
    case "optional":
      return value === null || value === undefined ? null : conformGroup(field.fields, value, refs, at, problems);
    case "list": {
      const items = (Array.isArray(value) ? value : []).slice(0, 500).map((item, index) => {
        const title = asRecord(item)[field.titleKey];
        const name = typeof title === "string" && title.trim() ? title.trim() : `${field.itemName} ${index + 1}`;
        return conformGroup(field.fields, item, refs, `${at} › ${name}`, problems);
      });
      for (const key of field.unique ?? []) {
        const seen = new Set<unknown>();
        for (const item of items) {
          if (seen.has(item[key])) problems.push(`${at}: two entries share the same ${key} ("${String(item[key])}"). Each must be different.`);
          seen.add(item[key]);
        }
      }
      return items;
    }
  }
}

function conformGroup(fields: Field[], value: unknown, refs: Refs, where: string, problems: string[]): Record<string, unknown> {
  const source = asRecord(value);
  return Object.fromEntries(fields.map((field) => [field.key, conform(field, source[field.key], refs, where, problems)]));
}

// ── Reading and writing by path ─────────────────────────────────────────────

export type Path = (string | number)[];

export function getIn(root: unknown, path: Path): unknown {
  return path.reduce<unknown>((node, key) => (node == null ? undefined : (node as Record<string | number, unknown>)[key]), root);
}

/** Returns a copy of `root` with the value at `path` replaced. Nothing is mutated. */
export function setIn<T>(root: T, path: Path, value: unknown): T {
  if (path.length === 0) return value as T;
  const [head, ...rest] = path as [string | number, ...Path];
  if (Array.isArray(root)) {
    const copy = [...root];
    copy[head as number] = setIn(copy[head as number], rest, value);
    return copy as T;
  }
  const record = asRecord(root);
  return { ...record, [head]: setIn(record[head as string], rest, value) } as T;
}
