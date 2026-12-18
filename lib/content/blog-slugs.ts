import type { Locale, Localized } from "@/lib/i18n/config";

/**
 * Each post's URL slug, per language, keyed by the post's id in `blog.ts`.
 * Kept apart from the posts themselves because the language switcher, a
 * client component, needs it: importing `blog.ts` there would ship every
 * article's text in the client bundle.
 */
export const postSlugs = {
  "tarifo-launch": {
    fr: "tarifo-disponible-sur-google-play",
    en: "tarifo-on-google-play",
  },
  "offline-first": {
    fr: "hors-ligne-contrainte-d-ingenierie",
    en: "offline-first-engineering-constraint",
  },
} satisfies Record<string, Localized<string>>;

export type PostId = keyof typeof postSlugs;

/** The same post's slug in another language, if `slug` names a post at all. */
export function translatePostSlug(slug: string, next: Locale): string | undefined {
  const entry = Object.values(postSlugs).find((slugs) =>
    Object.values(slugs).includes(slug),
  );
  return entry?.[next];
}
