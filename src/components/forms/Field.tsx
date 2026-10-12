import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";

const control =
  "w-full rounded-2xl border-[1.5px] bg-white px-4 text-base text-ink shadow-[0_1px_2px_rgba(11,21,38,0.04)] transition-[border-color,box-shadow] duration-200 placeholder:text-mute/80 hover:border-ink/40 focus:border-azure-deep focus:outline-none focus:ring-4 focus:ring-azure/15";

interface FieldShellProps {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

function FieldShell({ id, label, optional, hint, error, children, className }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold">
        {label}
        {optional ? <span className="text-[0.8125rem] font-normal text-mute">{t.form.optional}</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="t-small mt-1.5 text-mute">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="t-small mt-1.5 font-semibold text-alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

const border = (error?: string) => (error ? "border-alert" : "border-ink/15");

type Common = { id: string; label: string; optional?: boolean; hint?: string; error?: string; wrapperClassName?: string };

export function TextField({
  id,
  label,
  optional,
  hint,
  error,
  wrapperClassName,
  ...input
}: Common & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error} className={wrapperClassName}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-14", border(error))}
        {...input}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  optional,
  hint,
  error,
  wrapperClassName,
  children,
  ...select
}: Common & Omit<ComponentProps<"select">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error} className={wrapperClassName}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-14 pe-10", border(error))}
        {...select}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  optional,
  hint,
  error,
  wrapperClassName,
  ...textarea
}: Common & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error} className={wrapperClassName}>
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "min-h-32 py-3.5 leading-normal", border(error))}
        {...textarea}
      />
    </FieldShell>
  );
}
