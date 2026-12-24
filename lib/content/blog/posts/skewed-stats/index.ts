import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "skewed-stats",
    published: "2026-12-24",
    tags: ["Google Play", "Analytics", "Indie dev"],
    series: { id: "mobile-apps-year-one", part: 4, total: 11 },
    cover: {
      src: "/blog/skewed-stats/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "486 sur 565, avec une barre presque entièrement orange : la part de mes propres achats de test parmi les commandes de ma Play Console.",
        en: "486 out of 565, with a bar that is almost entirely orange: the share of my own test purchases among the orders in my Play Console.",
      },
    },
  },
  { fr, en },
);
