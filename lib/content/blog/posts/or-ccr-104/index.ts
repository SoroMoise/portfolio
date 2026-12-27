import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "or-ccr-104",
    published: "2026-12-28",
    tags: ["Google Play", "Play Console", "Paiement"],
    cover: {
      src: "/blog/or-ccr-104/cover.png",
      width: 1200,
      height: 630,
      alt: {
        fr: "Deux paiements comparés : en haut, une carte rechargée depuis un téléphone est bloquée ; en bas, une carte liée à une banque est acceptée.",
        en: "Two payments compared: at the top, a card topped up from a phone is blocked; at the bottom, a card linked to a bank is accepted.",
      },
    },
  },
  { fr, en },
);
