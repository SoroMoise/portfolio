import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "payout-rejected",
    published: "2026-12-23",
    tags: ["Google Play", "Play Console", "Monétisation"],
    cover: {
      src: "/blog/payout-rejected/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "Deux trajets pour les mêmes dollars : en haut, le virement direct vers la banque est bloqué ; en bas, il passe par une banque intermédiaire et arrive.",
        en: "Two routes for the same dollars: at the top, the direct transfer to the bank is blocked; at the bottom, it goes through an intermediary bank and arrives.",
      },
    },
  },
  { fr, en },
);
