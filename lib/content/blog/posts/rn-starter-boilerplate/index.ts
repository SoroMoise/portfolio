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
      src: "/blog/rn-starter-boilerplate/cover.jpg",
      width: 1200,
      height: 630,
      alt: {
        fr: "Le titre « Chaque nouvelle app me prend moins de temps que la précédente. Voici comment. » à côté d'un ordinateur portable qui affiche un boilerplate React Native, d'où partent des flèches vers trois téléphones.",
        en: "The French title « Chaque nouvelle app me prend moins de temps que la précédente » (each new app takes me less time than the last) next to a laptop showing a React Native boilerplate, with arrows leading to three phones.",
      },
    },
  },
  { fr, en },
);
