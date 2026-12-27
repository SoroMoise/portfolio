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
      src: "/blog/twelve-testers/cover.jpg",
      width: 1200,
      height: 630,
      alt: {
        fr: "Le chiffre 12 au-dessus de 12 testeurs, téléphone en main, et le chiffre 14 au-dessus d'un calendrier rempli de coches, avec une flèche vers un téléphone qui affiche un cadenas ouvert : la règle du test fermé de Google Play.",
        en: "The number 12 above 12 testers holding their phones, and the number 14 above a calendar full of ticks, with an arrow to a phone showing an open padlock: the Google Play closed testing rule.",
      },
    },
  },
  { fr, en },
);
