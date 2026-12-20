import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "year-one-intro",
    published: "2026-12-20",
    tags: ["Google Play", "React Native", "Indie dev", "AdMob"],
    series: { id: "mobile-apps-year-one", part: 1, total: 11 },
  },
  { fr, en },
);
