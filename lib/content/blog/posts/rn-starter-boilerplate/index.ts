import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "rn-starter-boilerplate",
    published: "2026-12-27",
    tags: ["React Native", "Boilerplate", "Indie dev"],
    series: { id: "mobile-apps-year-one", part: 5, total: 11 },
    cover: {
      src: "/blog/rn-starter-boilerplate/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "461 commits, à côté d'un graphique en barres des commits de mon boilerplate React Native, mois par mois, de juin à décembre 2026.",
        en: "461 commits, next to a bar chart of my React Native boilerplate's commits, month by month, from June to December 2026.",
      },
    },
  },
  { fr, en },
);
