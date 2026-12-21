import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "twelve-testers",
    published: "2026-12-21",
    tags: ["Google Play", "Test fermé", "Indie dev"],
    series: { id: "mobile-apps-year-one", part: 2, total: 11 },
    cover: {
      src: "/blog/twelve-testers/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "Le chiffre 12 au-dessus de 12 silhouettes de testeurs, et le chiffre 14 au-dessus d'une barre de 14 jours entièrement remplie : la règle du test fermé de Google Play.",
        en: "The number 12 above 12 tester silhouettes, and the number 14 above a fully filled bar of 14 days: the Google Play closed testing rule.",
      },
    },
  },
  { fr, en },
);
