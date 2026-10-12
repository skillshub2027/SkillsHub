/**
 * The content store: one JSON file holding whatever has been saved in the
 * admin. A section that has never been saved falls back to its default from
 * `src/content/sections.ts`.
 *
 * The file lives in DATA_DIR (./data by default; a mounted volume in Docker,
 * so edits survive rebuilds). Uploaded photos live beside it in `uploads/`.
 */
import fs from "node:fs";
import path from "node:path";
import { defaults, type SectionKey, type Sections } from "@/content/sections";

export const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const STORE_FILE = path.join(DATA_DIR, "content.json");
const PREVIOUS_FILE = path.join(DATA_DIR, "content.previous.json");

type Saved = Partial<Sections>;

let cache: { mtimeMs: number; saved: Saved } | null = null;

/** Reads the saved sections, re-reading the file only when it has changed on disk. */
function readSaved(): Saved {
  try {
    const { mtimeMs } = fs.statSync(STORE_FILE);
    if (cache && cache.mtimeMs === mtimeMs) return cache.saved;
    const saved = JSON.parse(fs.readFileSync(STORE_FILE, "utf8")) as Saved;
    cache = { mtimeMs, saved };
    return saved;
  } catch (error) {
    // No file yet is the normal first-run state. Anything else is worth knowing about.
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error("[store] Could not read the content store, serving defaults:", error);
    }
    return {};
  }
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Saved content, with any field it lacks taken from the default. This is what
 * lets the site gain new editable fields without breaking content that was
 * saved before they existed. Lists and deliberate nulls are kept as saved.
 */
function withDefaults<T>(fallback: T, saved: unknown): T {
  if (saved === undefined) return fallback;
  if (!isPlainObject(fallback) || !isPlainObject(saved)) return saved as T;
  const merged: Record<string, unknown> = { ...saved };
  for (const key of Object.keys(fallback)) merged[key] = withDefaults(fallback[key], saved[key]);
  return merged as T;
}

/** The current content of one section: the saved version if there is one, otherwise the default. */
export function getSection<K extends SectionKey>(key: K): Sections[K] {
  return withDefaults(defaults[key], readSaved()[key]);
}

/** True when the section has been saved in the admin at least once. */
export function isCustomised(key: SectionKey): boolean {
  return readSaved()[key] !== undefined;
}

/**
 * Saves one section. The write is atomic (temp file, then rename), and the
 * previous version of the whole store is kept as `content.previous.json`.
 */
export function saveSection<K extends SectionKey>(key: K, value: Sections[K]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const next: Saved = { ...readSaved(), [key]: value };
  if (fs.existsSync(STORE_FILE)) fs.copyFileSync(STORE_FILE, PREVIOUS_FILE);
  const temp = `${STORE_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(next, null, 2));
  fs.renameSync(temp, STORE_FILE);
  cache = null;
}

/** Discards the saved version of a section, returning it to its default content. */
export function resetSection(key: SectionKey): void {
  const next: Saved = { ...readSaved() };
  delete next[key];
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(STORE_FILE)) fs.copyFileSync(STORE_FILE, PREVIOUS_FILE);
  fs.writeFileSync(STORE_FILE, JSON.stringify(next, null, 2));
  cache = null;
}
