import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    // A test page for every block, kept as a draft on purpose: `next dev`
    // shows it, `next build` leaves it out. Never publish it.
    id: "blocks-preview",
    published: "2026-12-20",
    tags: ["Blog", "Test"],
    draft: true,
    project: "tarifo",
    cover: {
      src: "/blog/blocks-preview/cover.jpg",
      width: 1200,
      height: 630,
      alt: {
        fr: "Trois écrans de téléphone inclinés sur un fond sombre quadrillé, à côté du texte « 10 apps, 1 an ».",
        en: "Three tilted phone screens on a dark grid backdrop, next to the words \"10 apps, 1 an\".",
      },
    },
    series: { id: "blocks-preview", part: 2, total: 3 },
  },
  { fr, en },
);
