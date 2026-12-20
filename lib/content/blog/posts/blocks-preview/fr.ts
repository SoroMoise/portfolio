import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Aperçu de tous les blocs du blog, pour vérifier leur rendu",
  description: "Un brouillon de test qui utilise chaque type de bloc, chaque marque de texte, une couverture et une série. Il n'est jamais publié.",
  keyPoints: [
    "Ce brouillon n'apparaît qu'avec next dev : la build de production l'exclut partout.",
    "Il montre chaque bloc dans les deux thèmes, sur mobile comme sur ordinateur.",
  ],
  body: [
    {
      type: "p",
      text: "Ce paragraphe utilise toutes les marques : du **gras**, de l'*italique*, du `code`, un [lien interne](/fr/work/tarifo), un [lien externe](https://nextjs.org) et des marques imbriquées : **un passage en gras avec un mot en *italique***, ou *une phrase en italique avec un [lien](/fr/blog)*. Un astérisque isolé, comme dans 5 * 3, reste du texte.",
    },
    { type: "h2", id: "texte", text: "Texte, listes et citation" },
    { type: "h3", text: "Une liste à puces" },
    {
      type: "list",
      items: [
        "Un élément avec du **gras**.",
        "Un élément avec un [lien](/fr/work).",
        "Un élément avec du `code`.",
      ],
    },
    { type: "h3", text: "Une liste numérotée" },
    {
      type: "list",
      ordered: true,
      items: [
        "Publier l'application.",
        "Mesurer les installations.",
        "Corriger, puis recommencer.",
      ],
    },
    {
      type: "quote",
      text: "Une application qu'on garde est une application qui *répond* partout.",
    },
    {
      type: "stats",
      items: [
        { value: "801", label: "installations" },
        { value: "7", label: "applications publiées" },
        { value: "20", label: "langues" },
      ],
    },
    { type: "h2", id: "images", text: "Images et galerie" },
    {
      type: "image",
      src: "/blog/blocks-preview/installs.webp",
      alt: "Le nombre 801 en grand, sous le mot « installations », à côté d'un écran de téléphone.",
      width: 1200,
      height: 800,
      caption: "Une image dans la colonne de texte, avec une légende qui accepte le **gras** et les [liens](/fr/work).",
    },
    {
      type: "image",
      src: "/blog/blocks-preview/workspace.webp",
      alt: "Cinq écrans de téléphone en éventail sur un fond sombre quadrillé.",
      width: 1600,
      height: 800,
      caption: "Une image large, qui déborde de la colonne sur grand écran.",
      wide: true,
    },
    {
      type: "gallery",
      images: [
        {
          src: "/blog/blocks-preview/screen-1.webp",
          alt: "Tarifo, la liste des devis.",
          width: 720,
          height: 1280,
        },
        {
          src: "/blog/blocks-preview/screen-2.webp",
          alt: "Tarifo, l'édition d'un devis.",
          width: 720,
          height: 1280,
        },
        {
          src: "/blog/blocks-preview/screen-3.webp",
          alt: "Tarifo, l'aperçu du PDF.",
          width: 720,
          height: 1280,
        },
      ],
      caption: "Trois captures en portrait : côte à côte sur ordinateur, en défilement horizontal sur mobile.",
    },
    { type: "h2", id: "code", text: "Code et tableau" },
    {
      type: "code",
      language: "ts",
      filename: "lib/rates.ts",
      highlight: [3, 4, 11],
      code: `// Les taux restent sur le téléphone : le réseau ne fait que les rafraîchir.
export async function rates(): Promise<Rates> {
  const cached = await storage.get<Rates>("rates");
  if (cached && !isStale(cached)) return cached;

  try {
    const fresh = await fetchRates();
    await storage.set("rates", fresh);
    return fresh;
  } catch {
    return cached ?? bundledRates;
  }
}`,
    },
    {
      type: "code",
      language: "bash",
      code: `pnpm add shiki
pnpm build`,
    },
    {
      type: "table",
      caption: "Un tableau avec des marques dans les cellules ; il défile horizontalement sur mobile.",
      head: ["Application", "Ce qui tourne sur le téléphone", "Langage natif"],
      rows: [
        ["[BG Remover](/fr/work/background-eraser)", "Le détourage par IA", "Aucun"],
        ["[Noise Remover](/fr/work/noise-remover)", "Le débruitage de la voix", "**C++**"],
        ["[Deep Focus](/fr/work/deep-focus)", "Le blocage des distractions", "*Kotlin*"],
      ],
    },
    { type: "h2", id: "encadres", text: "Encadrés, application et vidéo" },
    {
      type: "callout",
      variant: "tip",
      title: "Une astuce",
      text: "Le texte d'un encadré accepte les marques : **gras**, *italique*, `code` et [liens](/fr/blog).",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Un avertissement",
      text: "Ce brouillon ne doit jamais être publié.",
    },
    {
      type: "callout",
      variant: "mistake",
      title: "Une erreur à éviter",
      text: "Publier sans tester l'application hors ligne.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "Une leçon retenue",
      text: "Le téléphone fait le travail ; le réseau ne fait que rafraîchir.",
    },
    { type: "appCard", project: "tarifo" },
    { type: "divider" },
    { type: "youtube", id: "aqz-KE-bpKQ", title: "Big Buck Bunny (Blender Foundation)" },
    { type: "p", text: "Fin de l'aperçu. La FAQ et la navigation de série suivent." },
  ],
  faq: [
    {
      question: "Ce brouillon sera-t-il publié ?",
      answer: "Non : il sert seulement à vérifier le rendu des blocs.",
    },
  ],
};

export default content;
