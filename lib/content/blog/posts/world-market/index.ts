import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "world-market",
    published: "2026-12-22",
    tags: ["Google Play", "Monétisation", "International"],
    series: { id: "mobile-apps-year-one", part: 3, total: 11 },
    cover: {
      src: "/blog/world-market/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "Barres horizontales des commandes payées par pays : États-Unis 7, Australie 3, puis Royaume-Uni, Brésil, Mexique, Koweït et zone euro avec 1 commande chacun.",
        en: "Horizontal bars of paid orders by country: United States 7, Australia 3, then the United Kingdom, Brazil, Mexico, Kuwait and the euro area with 1 order each.",
      },
    },
  },
  { fr, en },
);
