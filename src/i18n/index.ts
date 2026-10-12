import { defaultLocale, locales, type Locale } from "./config";
import { en, type Dictionary } from "./en";

const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? en;
}

/** Interface wording for the active language. */
export const t = getDictionary();
export const locale = defaultLocale;
export const dir = locales[defaultLocale].dir;
