import type { Program, ProgramFee } from "@/content/types";
import { t } from "@/i18n";

// Day-month-year, which reads unambiguously to an international audience.
const locale = "en-GB";

// Content dates are plain calendar dates (YYYY-MM-DD), so they are formatted
// in UTC to show the same day to every visitor.
const dateOptions = { timeZone: "UTC" } as const;

export function formatDate(iso: string, style: "long" | "short" = "long"): string {
  return new Intl.DateTimeFormat(locale, {
    ...dateOptions,
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function dateParts(iso: string): { day: string; month: string; year: string; weekday: string } {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...dateOptions, ...options }).format(date);
  return {
    day: part({ day: "2-digit" }),
    month: part({ month: "short" }),
    year: part({ year: "numeric" }),
    weekday: part({ weekday: "long" }),
  };
}

export function formatFee(fee: ProgramFee): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: fee.currency,
    maximumFractionDigits: 0,
  }).format(fee.amount);
}

export function totalHours(program: Program): number {
  const fromModules = program.modules.reduce((sum, module) => sum + (module.hours ?? 0), 0);
  return fromModules || program.duration.weeks * program.duration.hoursPerWeek;
}

/** Short duration for cards: "12 weeks", or total hours for single-week workshops. */
export function shortDuration(program: Program): string {
  return program.duration.weeks > 1 ? t.program.weeks(program.duration.weeks) : `${totalHours(program)} hours`;
}

export function workload(program: Program): string {
  return t.program.workload(program.duration.weeks, program.duration.hoursPerWeek);
}
