import type { Localized } from "@/lib/i18n/config";

/**
 * Series a post can belong to. The title is what the series navigation shows,
 * in each language.
 */
export const series = {
  "mobile-apps-year-one": {
    title: {
      fr: "1 an, 9 applications mobiles : mon retour d'expérience",
      en: "One year, nine mobile apps: what I learned",
    },
  },
  "blocks-preview": {
    title: { fr: "Série de démonstration", en: "Demo series" },
  },
} satisfies Record<string, { title: Localized<string> }>;

export type SeriesId = keyof typeof series;
