# Localization: adding Arabic

English is the only published language. The site is prepared for Arabic and right-to-left layout, but no Arabic text
ships with it: translations should come from the academy, not from a machine.

## What is already in place

- **Direction-aware layout.** Components use logical spacing and alignment (`ps-`, `pe-`, `ms-`, `start-`, `end-`,
  `text-end`, `border-s`) rather than left and right, so they mirror when the page direction is `rtl`. Directional
  icons flip with `rtl:rotate-180`.
- **`<html lang dir>`** is set from `src/i18n/config.ts`.
- **Interface wording is separate from components.** Every button label, form message and menu item is in
  `src/i18n/en.ts`.
- **Page copy and content are data**, in `src/content`, not hard-coded in components.
- **Dates and fees** are formatted with `Intl` in `src/lib/format.ts`.

## Steps to switch Arabic on

1. **Translate the interface.** Copy `src/i18n/en.ts` to `src/i18n/ar.ts`, translate the values, type it as
   `Dictionary`, and register it in the `dictionaries` map in `src/i18n/index.ts`.
2. **Translate the content.** The simplest approach is a parallel folder: `src/content/ar/` holding translated copies
   of `programs.ts`, `instructors.ts`, the `pages/` files and so on, with the same `id`s and `slug`s. Then give the
   functions in `src/lib/content.ts` a `locale` parameter that selects the folder.
3. **Add locale routing.** Move the page folders in `src/app` into `src/app/[locale]/`, read `locale` from the route
   params in the layout, and pass it to `getDictionary(locale)` and the content functions. Add a `proxy.ts` that
   redirects `/` to the visitor's preferred locale. The Next.js internationalization guide covers this pattern.
4. **Replace the module-level `t` import.** Components currently import `t` from `@/i18n`, which resolves to the
   default language. With routing in place, server components should call `getDictionary(locale)` and pass the wording
   they need to client components as props.
5. **Add an Arabic typeface.** Archivo has no Arabic glyphs. Load an Arabic family with `next/font` in the layout (IBM
   Plex Sans Arabic and Noto Kufi Arabic both pair well with it) and add it to `--font-sans` for `[lang="ar"]`. The
   width-based type utilities in `globals.css` (`font-stretch`) only affect Archivo, so review heading sizes in Arabic.
6. **Enable the locale** by setting `enabled: true` for `ar` in `src/i18n/config.ts`, and add a language switcher to
   the header.
7. **Add `hreflang` alternates** in `pageMetadata` (`src/lib/seo.ts`) and list both languages in the sitemap.
8. **Review in RTL.** Check the hero composition, the programs dropdown, the timetable and the forms. Phone numbers,
   times and email addresses should stay left-to-right.

## Things to decide first

- Whether dates in Arabic should use Arabic-Indic or Western numerals (`ar` versus `ar-u-nu-latn` in `Intl`).
- Whether program names stay in English, are translated, or show both.
- Who approves translations before they are published.
