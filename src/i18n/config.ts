/**
 * Language setup. English is the only published language.
 *
 * Arabic is declared here so the direction, font and routing work is ready,
 * but it stays disabled until approved translations exist. See
 * docs/LOCALIZATION.md for the steps to switch it on.
 */
export const locales = {
  en: { label: "English", dir: "ltr", enabled: true },
  ar: { label: "العربية", dir: "rtl", enabled: false },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = "en";
