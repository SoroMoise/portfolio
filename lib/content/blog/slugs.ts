import type { Locale, Localized } from "@/lib/i18n/config";

/**
 * Each post's URL slug, per language, keyed by the post's id (its folder in
 * `posts/`). Kept apart from the posts themselves because the language
 * switcher, a client component, needs it: importing the posts there would ship
 * every article's text in the client bundle.
 */
export const publishedSlugs = {
  "or-ccr-104": {
    fr: "or-ccr-104-google-carte-prepayee-refusee",
    en: "or-ccr-104-google-prepaid-card-declined",
  },
  "rn-starter-boilerplate": {
    fr: "boilerplate-react-native-chaque-app-plus-vite",
    en: "react-native-boilerplate-each-app-faster",
  },
  "skewed-stats": {
    fr: "mes-tests-faussaient-mes-statistiques",
    en: "my-own-tests-skewed-my-stats",
  },
  "payout-rejected": {
    fr: "virement-google-play-refuse-compte-cloture",
    en: "google-play-payout-rejected-account-closed",
  },
  "world-market": {
    fr: "apps-pour-le-monde-entier",
    en: "apps-for-the-whole-world",
  },
  "twelve-testers": {
    fr: "trouver-12-testeurs-google-play",
    en: "finding-12-testers-google-play",
  },
  "year-one-intro": {
    fr: "1-an-9-applications-255-dollars",
    en: "one-year-nine-apps-255-dollars",
  },
  "tarifo-launch": {
    fr: "tarifo-disponible-sur-google-play",
    en: "tarifo-on-google-play",
  },
  "offline-first": {
    fr: "hors-ligne-contrainte-d-ingenierie",
    en: "offline-first-engineering-constraint",
  },
} satisfies Record<string, Localized<string>>;

/**
 * The slugs of posts marked `draft` in their `posts/<id>/index.ts`. The client
 * code only reads them under `next dev`, so a production bundle never names a
 * post that is not out yet. On publishing, move the entry up to `publishedSlugs`: the
 * build fails if a published post is still here.
 */
export const draftSlugs = {
  // A test page for every block. Never publish it.
  "blocks-preview": {
    fr: "apercu-des-blocs",
    en: "blocks-preview",
  },
} satisfies Record<string, Localized<string>>;

export type PostId = keyof typeof publishedSlugs | keyof typeof draftSlugs;

/** The same post's slug in another language, if `slug` names a post at all. */
export function translatePostSlug(slug: string, next: Locale): string | undefined {
  // Merged in this branch only, so a production bundle drops `draftSlugs` whole.
  const slugs: Record<string, Localized<string>> =
    process.env.NODE_ENV === "development" ? { ...publishedSlugs, ...draftSlugs } : publishedSlugs;
  const entry = Object.values(slugs).find((s) => Object.values(s).includes(slug));
  return entry?.[next];
}
