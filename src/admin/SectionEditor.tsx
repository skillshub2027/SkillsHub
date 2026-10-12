"use client";

import { ArrowDown, ArrowUp, Check, ChevronDown, CircleAlert, ExternalLink, ImageUp, LoaderCircle, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { SectionKey } from "@/content/sections";
import { cn } from "@/lib/cn";
import { blankGroup, getIn, optionsFor, setIn, slugify, type Field, type ImageValue, type Path, type Refs } from "./fields";
import { specs } from "./specs";

interface SectionEditorProps {
  sectionKey: SectionKey;
  slug: string;
  label: string;
  /** Public page this section appears on. */
  path: string;
  initial: unknown;
  refs: Refs;
  customised: boolean;
}

type Change = (path: Path, value: unknown) => void;

const input =
  "w-full rounded-xl border-[1.5px] border-ink/15 bg-white px-3.5 text-[0.9375rem] text-ink transition-[border-color,box-shadow] placeholder:text-mute/70 hover:border-ink/35 focus:border-azure-deep focus:outline-none focus:ring-4 focus:ring-azure/15";
const smallButton =
  "inline-flex size-10 items-center justify-center rounded-lg text-charcoal transition-colors hover:bg-chalk-deep hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

// ── One field ───────────────────────────────────────────────────────────────

function Label({ htmlFor, field }: { htmlFor?: string; field: Field }) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="block text-[0.875rem] font-semibold text-ink">
        {field.label}
      </label>
      {field.help ? <p className="mt-0.5 text-[0.8125rem] leading-snug text-mute">{field.help}</p> : null}
    </div>
  );
}

function ImageField({ field, value, path, onChange }: { field: Extract<Field, { type: "image" }>; value: ImageValue | null; path: Path; onChange: Change }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const current = value ?? { src: "", alt: "" };

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = (await response.json().catch(() => null)) as { ok: boolean; src?: string; message?: string } | null;
      if (response.ok && result?.ok && result.src) onChange(path, { ...current, src: result.src });
      else setError(result?.message ?? "The photo could not be uploaded.");
    } catch {
      setError("The photo could not be uploaded. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <Label field={field} />
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-chalk/60 p-3 sm:flex-row">
        <div className="relative aspect-[4/3] w-full flex-none overflow-hidden rounded-xl bg-chalk-deep sm:w-52">
          {current.src ? (
            // A plain <img>: this is a preview of whatever was just chosen, not a page image.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.src} alt="" className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center text-[0.8125rem] text-mute">No photo yet</div>
          )}
          {busy ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70">
              <LoaderCircle aria-hidden className="size-6 animate-spin text-azure-deep" />
            </div>
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileRef}
              id={`${id}-file`}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void upload(file);
              }}
            />
            <label
              htmlFor={`${id}-file`}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-ink px-4 text-[0.875rem] font-semibold text-white transition-colors hover:bg-azure-deep focus-within:ring-4 focus-within:ring-azure/30",
                busy && "pointer-events-none opacity-60",
              )}
            >
              <ImageUp aria-hidden className="size-4" />
              {current.src ? "Replace photo" : "Upload photo"}
            </label>
            {field.optional && current.src ? (
              <button type="button" onClick={() => onChange(path, null)} className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[0.875rem] font-semibold hover:border-ink/40">
                Remove
              </button>
            ) : null}
          </div>
          <p className="mt-2 text-[0.8125rem] text-mute">JPEG, PNG or WebP, up to 12 MB. It is resized automatically.</p>
          {error ? (
            <p role="alert" className="mt-2 text-[0.8125rem] font-semibold text-alert">
              {error}
            </p>
          ) : null}
          <label htmlFor={`${id}-alt`} className="mt-3 block text-[0.8125rem] font-semibold">
            Description of the photo
          </label>
          <input
            id={`${id}-alt`}
            type="text"
            value={current.alt}
            placeholder="What the photo shows, for people using screen readers"
            onChange={(event) => onChange(path, { ...current, alt: event.target.value })}
            className={cn(input, "mt-1 h-10")}
          />
        </div>
      </div>
    </div>
  );
}

function StringsField({ field, value, path, onChange }: { field: Extract<Field, { type: "strings" }>; value: string[]; path: Path; onChange: Change }) {
  const id = useId();
  const update = (next: string[]) => onChange(path, next);
  return (
    <div>
      <Label field={field} />
      <ul className="space-y-2">
        {value.map((entry, index) => (
          <li key={index} className="flex items-start gap-1.5">
            {field.long ? (
              <textarea
                aria-label={`${field.label}: ${field.itemLabel} ${index + 1}`}
                value={entry}
                rows={3}
                onChange={(event) => update(value.map((item, i) => (i === index ? event.target.value : item)))}
                className={cn(input, "py-2.5 leading-normal")}
              />
            ) : (
              <input
                aria-label={`${field.label}: ${field.itemLabel} ${index + 1}`}
                type="text"
                value={entry}
                onChange={(event) => update(value.map((item, i) => (i === index ? event.target.value : item)))}
                className={cn(input, "h-10")}
              />
            )}
            <button type="button" aria-label={`Move ${field.itemLabel} ${index + 1} up`} disabled={index === 0} className={smallButton} onClick={() => update(move(value, index, -1))}>
              <ArrowUp aria-hidden className="size-4" />
            </button>
            <button type="button" aria-label={`Remove ${field.itemLabel} ${index + 1}`} className={cn(smallButton, "hover:bg-alert/10 hover:text-alert")} onClick={() => update(value.filter((_, i) => i !== index))}>
              <Trash2 aria-hidden className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        id={id}
        onClick={() => update([...value, ""])}
        className="mt-2 inline-flex h-10 items-center gap-1.5 rounded-full border border-dashed border-ink/25 px-3.5 text-[0.8125rem] font-semibold text-charcoal hover:border-azure-deep hover:text-azure-deep"
      >
        <Plus aria-hidden className="size-4" />
        Add {field.itemLabel}
      </button>
    </div>
  );
}

function move<T>(list: T[], index: number, by: number): T[] {
  const target = index + by;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target] as T, next[index] as T];
  return next;
}

function ListField({ field, value, path, refs, onChange }: { field: Extract<Field, { type: "list" }>; value: Record<string, unknown>[]; path: Path; refs: Refs; onChange: Change }) {
  const [open, setOpen] = useState<number | null>(null);
  const titleOf = (item: Record<string, unknown>, index: number) => {
    const title = item[field.titleKey];
    return typeof title === "string" && title.trim() ? title : `${field.itemName} ${index + 1}`;
  };

  return (
    <div>
      {field.help ? <p className="mb-3 text-[0.8125rem] leading-snug text-mute">{field.help}</p> : null}
      <ul className="space-y-2">
        {value.map((item, index) => {
          const isOpen = open === index;
          const title = titleOf(item, index);
          const hidden = item.status === "draft" || item.status === "archived";
          return (
            <li key={(item.id as string) ?? index} className={cn("rounded-2xl border bg-white transition-shadow", isOpen ? "border-azure/40 shadow-[var(--shadow-card)]" : "border-line")}>
              <div className="flex items-center gap-1 p-1.5 ps-2">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex min-h-10 min-w-0 flex-1 items-center gap-2.5 rounded-xl px-2 text-start hover:bg-chalk"
                >
                  <ChevronDown aria-hidden className={cn("size-4 flex-none text-mute transition-transform", isOpen && "rotate-180")} />
                  <span className="truncate text-[0.9375rem] font-semibold">{title}</span>
                  {hidden ? <span className="flex-none rounded-full bg-chalk-deep px-2 py-0.5 text-[0.75rem] font-semibold text-mute">Hidden</span> : null}
                  {item.demo === true ? <span className="flex-none rounded-full border border-dashed border-ink/30 px-2 py-0.5 text-[0.75rem] font-semibold text-mute">Sample</span> : null}
                </button>
                <button type="button" aria-label={`Move ${title} up`} disabled={index === 0} className={smallButton} onClick={() => { onChange(path, move(value, index, -1)); setOpen(null); }}>
                  <ArrowUp aria-hidden className="size-4" />
                </button>
                <button type="button" aria-label={`Move ${title} down`} disabled={index === value.length - 1} className={smallButton} onClick={() => { onChange(path, move(value, index, 1)); setOpen(null); }}>
                  <ArrowDown aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${title}`}
                  className={cn(smallButton, "hover:bg-alert/10 hover:text-alert")}
                  onClick={() => {
                    if (!window.confirm(`Delete “${title}”? This takes effect when you save.`)) return;
                    onChange(path, value.filter((_, i) => i !== index));
                    setOpen(null);
                  }}
                >
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </div>
              {isOpen ? (
                <div className="border-t border-line p-4 sm:p-5">
                  <Fields fields={field.fields} value={item} path={[...path, index]} refs={refs} onChange={onChange} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          onChange(path, [...value, blankGroup(field.fields, refs)]);
          setOpen(value.length);
        }}
        className="mt-3 inline-flex h-10 items-center gap-2 rounded-full border border-dashed border-ink/25 px-4 text-[0.875rem] font-semibold text-charcoal hover:border-azure-deep hover:text-azure-deep"
      >
        <Plus aria-hidden className="size-4" />
        Add {field.itemName.toLowerCase()}
      </button>
    </div>
  );
}

function FieldView({ field, value, path, refs, onChange, siblings }: { field: Field; value: unknown; path: Path; refs: Refs; onChange: Change; siblings: Record<string, unknown> }) {
  const id = useId();

  switch (field.type) {
    case "id":
      return null;
    case "text":
    case "url":
    case "date":
      return (
        <div>
          <Label htmlFor={id} field={field} />
          <input
            id={id}
            type={field.type === "date" ? "date" : field.type === "url" ? "url" : "text"}
            value={typeof value === "string" ? value : ""}
            placeholder={field.type === "url" ? "https://" : field.placeholder}
            onChange={(event) => onChange(path, event.target.value)}
            className={cn(input, "h-11", field.type === "date" && "max-w-52")}
          />
        </div>
      );
    case "slug": {
      const source = typeof siblings.title === "string" ? siblings.title : typeof siblings.fullName === "string" ? siblings.fullName : typeof siblings.name === "string" ? siblings.name : "";
      return (
        <div>
          <Label htmlFor={id} field={field} />
          <div className="flex gap-2">
            <input id={id} type="text" value={typeof value === "string" ? value : ""} onChange={(event) => onChange(path, event.target.value)} onBlur={(event) => onChange(path, slugify(event.target.value))} className={cn(input, "h-11")} />
            {source ? (
              <button type="button" onClick={() => onChange(path, slugify(source))} className="h-11 flex-none rounded-xl border border-ink/15 px-3.5 text-[0.8125rem] font-semibold hover:border-ink/40">
                Make from name
              </button>
            ) : null}
          </div>
        </div>
      );
    }
    case "textarea":
      return (
        <div>
          <Label htmlFor={id} field={field} />
          <textarea id={id} rows={3} value={typeof value === "string" ? value : ""} onChange={(event) => onChange(path, event.target.value)} className={cn(input, "py-2.5 leading-normal")} />
        </div>
      );
    case "number":
      return (
        <div>
          <Label htmlFor={id} field={field} />
          <input id={id} type="number" min={field.min ?? 0} value={typeof value === "number" ? value : 0} onChange={(event) => onChange(path, event.target.value === "" ? 0 : Number(event.target.value))} className={cn(input, "h-11 max-w-40")} />
        </div>
      );
    case "boolean":
      return (
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-chalk/50 p-3.5">
          <input type="checkbox" checked={value === true} onChange={(event) => onChange(path, event.target.checked)} className="mt-0.5 size-5 flex-none accent-azure-deep" />
          <span>
            <span className="block text-[0.875rem] font-semibold">{field.label}</span>
            {field.help ? <span className="mt-0.5 block text-[0.8125rem] leading-snug text-mute">{field.help}</span> : null}
          </span>
        </label>
      );
    case "select": {
      const options = optionsFor(field, refs);
      return (
        <div>
          <Label htmlFor={id} field={field} />
          <select id={id} value={typeof value === "string" ? value : ""} onChange={(event) => onChange(path, event.target.value)} className={cn(input, "h-11 max-w-md pe-9")}>
            {field.emptyLabel !== undefined ? <option value="">{field.emptyLabel}</option> : null}
            {field.emptyLabel === undefined && !options.some((option) => option.value === value) ? <option value="">Choose…</option> : null}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      );
    }
    case "multi": {
      const options = optionsFor(field, refs);
      const chosen = Array.isArray(value) ? (value as string[]) : [];
      return (
        <fieldset>
          <legend className="mb-1.5 text-[0.875rem] font-semibold">{field.label}</legend>
          {field.help ? <p className="-mt-1 mb-2 text-[0.8125rem] text-mute">{field.help}</p> : null}
          {options.length === 0 ? <p className="text-[0.8125rem] text-mute">Nothing to choose from yet.</p> : null}
          <div className="flex flex-wrap gap-2">
            {options.map((option) => {
              const on = chosen.includes(option.value);
              return (
                <label key={option.value} className={cn("flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-3.5 text-[0.875rem] font-semibold transition-colors", on ? "border-azure-deep bg-sky text-azure-dark" : "border-ink/15 bg-white hover:border-ink/40")}>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(event) => onChange(path, event.target.checked ? [...chosen, option.value] : chosen.filter((entry) => entry !== option.value))}
                    className="size-4 accent-azure-deep"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      );
    }
    case "image":
      return <ImageField field={field} value={(value as ImageValue | null) ?? null} path={path} onChange={onChange} />;
    case "strings":
      return <StringsField field={field} value={Array.isArray(value) ? (value as string[]) : []} path={path} onChange={onChange} />;
    case "group":
      return (
        <fieldset className="rounded-2xl border border-line p-4">
          <legend className="px-1.5 text-[0.875rem] font-semibold">{field.label}</legend>
          {field.help ? <p className="mb-3 text-[0.8125rem] text-mute">{field.help}</p> : null}
          <Fields fields={field.fields} value={(value as Record<string, unknown>) ?? {}} path={path} refs={refs} onChange={onChange} />
        </fieldset>
      );
    case "optional": {
      const on = value !== null && value !== undefined;
      return (
        <fieldset className="rounded-2xl border border-line p-4">
          <legend className="px-1.5 text-[0.875rem] font-semibold">{field.label}</legend>
          <label className="flex cursor-pointer items-center gap-3">
            <input type="checkbox" checked={on} onChange={(event) => onChange(path, event.target.checked ? blankGroup(field.fields, refs) : null)} className="size-5 accent-azure-deep" />
            <span className="text-[0.875rem] font-semibold">{field.onLabel}</span>
          </label>
          {on ? (
            <div className="mt-4">
              <Fields fields={field.fields} value={value as Record<string, unknown>} path={path} refs={refs} onChange={onChange} />
            </div>
          ) : null}
        </fieldset>
      );
    }
    case "list":
      return (
        <div>
          <p className="mb-2 text-[0.875rem] font-semibold">{field.label}</p>
          <ListField field={field} value={Array.isArray(value) ? (value as Record<string, unknown>[]) : []} path={path} refs={refs} onChange={onChange} />
        </div>
      );
  }
}

function Fields({ fields, value, path, refs, onChange }: { fields: Field[]; value: Record<string, unknown>; path: Path; refs: Refs; onChange: Change }) {
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <FieldView key={field.key} field={field} value={value?.[field.key]} path={[...path, field.key]} refs={refs} onChange={onChange} siblings={value ?? {}} />
      ))}
    </div>
  );
}

// ── The section ─────────────────────────────────────────────────────────────

type Status = { kind: "idle" } | { kind: "saving" } | { kind: "saved" } | { kind: "failed"; problems: string[] };

export function SectionEditor({ sectionKey, slug, label, path, initial, refs, customised }: SectionEditorProps) {
  const router = useRouter();
  const panels = specs[sectionKey];
  const [value, setValue] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [active, setActive] = useState(0);
  const panel = panels[active] ?? panels[0]!;

  const onChange = useCallback<Change>((changePath, next) => {
    setValue((current: unknown) => setIn(current, changePath, next));
    setDirty(true);
    setStatus((current) => (current.kind === "saved" ? { kind: "idle" } : current));
  }, []);

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function send(method: "PUT" | "DELETE") {
    setStatus({ kind: "saving" });
    try {
      const response = await fetch(`/api/admin/content/${slug}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: method === "PUT" ? JSON.stringify(value) : undefined,
      });
      const result = (await response.json().catch(() => null)) as { ok: boolean; problems?: string[] } | null;
      if (response.ok && result?.ok) {
        setDirty(false);
        setStatus({ kind: "saved" });
        if (method === "DELETE") window.location.reload();
        else router.refresh();
        return;
      }
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      setStatus({ kind: "failed", problems: result?.problems ?? ["The changes could not be saved."] });
    } catch {
      setStatus({ kind: "failed", problems: ["The changes could not be saved. Check your connection and try again."] });
    }
  }

  // The choices offered in this section follow what is being edited right now.
  const liveRefs: Refs =
    sectionKey === "programs"
      ? {
          ...refs,
          categories: ((getIn(value, ["categories"]) as { id: string; name: string }[]) ?? []).map((entry) => ({ value: entry.id, label: entry.name || "Untitled category" })),
          programs: ((getIn(value, ["programs"]) as { id: string; title: string }[]) ?? []).map((entry) => ({ value: entry.id, label: entry.title || "Untitled program" })),
        }
      : refs;

  return (
    <div>
      <div className="sticky top-0 z-20 -mx-5 border-b border-line bg-white/95 px-5 py-3 backdrop-blur md:-mx-10 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate font-display text-[1.5rem] font-semibold tracking-[-0.02em]">{label}</h1>
            <p className="text-[0.8125rem] text-mute">
              {dirty ? "You have unsaved changes." : customised || status.kind === "saved" ? "Showing your saved content." : "Showing the original content. Nothing has been edited here yet."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={path} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[0.875rem] font-semibold hover:border-ink/40">
              View page
              <ExternalLink aria-hidden className="size-4" />
            </a>
            <button
              type="button"
              disabled={!dirty || status.kind === "saving"}
              onClick={() => void send("PUT")}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-azure-deep px-5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-azure disabled:cursor-not-allowed disabled:bg-ink/25"
            >
              {status.kind === "saving" ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : status.kind === "saved" && !dirty ? <Check aria-hidden className="size-4" /> : null}
              {status.kind === "saving" ? "Saving…" : status.kind === "saved" && !dirty ? "Saved" : "Save changes"}
            </button>
          </div>
        </div>
        <div aria-live="polite">
          {status.kind === "saved" && !dirty ? <p className="mt-2 text-[0.8125rem] font-semibold text-ok">Saved. The site is showing the new content now.</p> : null}
          {status.kind === "failed" ? (
            <div role="alert" className="mt-3 rounded-xl border border-alert/40 bg-alert/5 p-3.5">
              <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-alert">
                <CircleAlert aria-hidden className="size-4 flex-none" />
                Not saved. Fix the following and save again:
              </p>
              <ul className="mt-2 list-disc space-y-1 ps-9 text-[0.8125rem] text-ink">
                {status.problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label={`${label} parts`} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <ul className="flex gap-1.5 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible">
            {panels.map((entry, index) => (
              <li key={entry.label} className="flex-none">
                <button
                  type="button"
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => setActive(index)}
                  className={cn(
                    "flex min-h-10 w-full items-center rounded-xl px-3.5 text-start text-[0.875rem] font-semibold transition-colors",
                    index === active ? "bg-ink text-white" : "text-charcoal hover:bg-chalk-deep",
                  )}
                >
                  {entry.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-label={panel.label} className="min-w-0 rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-card)] md:p-7">
          <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.015em]">{panel.field.label}</h2>
          {panel.field.type === "group" && panel.field.help ? <p className="mt-1 text-[0.8125rem] text-mute">{panel.field.help}</p> : null}
          <div className="mt-5">
            {panel.field.type === "list" ? (
              <ListField key={panel.label} field={panel.field} value={(getIn(value, panel.path) as Record<string, unknown>[]) ?? []} path={panel.path} refs={liveRefs} onChange={onChange} />
            ) : (
              <Fields key={panel.label} fields={panel.field.fields} value={(getIn(value, panel.path) as Record<string, unknown>) ?? {}} path={panel.path} refs={liveRefs} onChange={onChange} />
            )}
          </div>
        </section>
      </div>

      {customised ? (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-ink/20 p-4">
          <p className="text-[0.8125rem] text-mute">Reset discards every saved edit in {label} and brings back the content the site launched with.</p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Reset ${label} to its original content? Your saved edits in this section will be lost.`)) void send("DELETE");
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[0.875rem] font-semibold text-charcoal hover:border-alert hover:text-alert"
          >
            <RotateCcw aria-hidden className="size-4" />
            Reset this section
          </button>
        </div>
      ) : null}
    </div>
  );
}
