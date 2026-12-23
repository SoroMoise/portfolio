import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Pourquoi mes apps visent le monde entier, et pas seulement la Côte d'Ivoire ou l'Afrique",
  description: "Un seul achat venu des États-Unis m'a rapporté plus que mes 7 premiers mois. Les trois raisons qui m'ont fait viser l'international, ce que disent mes ventes, et ce que ce choix coûte.",
  keyPoints: [
    "Mes apps visent le monde entier pour trois raisons : la taille du marché, le pouvoir d'achat et les habitudes de paiement.",
    "Hors achats de test, mes commandes payées sur Google Play viennent des États-Unis, d'Australie, du Royaume-Uni, du Brésil, du Mexique, du Koweït et de la zone euro.",
    "Les États-Unis pèsent à eux seuls environ la moitié de mes revenus Google Play.",
    "Un seul achat à vie de Health Log, aux États-Unis, m'a rapporté 50,99 $ nets, contre 26,67 $ pour mes 7 premiers mois.",
    "Le prix de ce choix : une concurrence mondiale et des traductions qui peuvent sonner peu naturelles dans certaines langues.",
  ],
  body: [
    {
      type: "p",
      text: "Mes apps ne visent pas seulement la Côte d'Ivoire, ni même l'Afrique, mais le monde entier. Voici les trois raisons de ce choix, ce que mes ventes en disent après un an, et ce qu'il coûte.",
    },
    {
      type: "image",
      src: "/blog/world-market/revenus-fr.webp",
      width: 1200,
      height: 700,
      alt: "Deux barres : 27 $ de revenus nets pour 7 mois de ventes, d'avril à octobre 2026, et une barre presque deux fois plus haute de 51 $ pour un seul achat, le 14 décembre 2026, aux États-Unis.",
      caption: "Revenus nets Google Play : mes 7 premiers mois, comparés à un seul achat à vie de Health Log.",
    },
    { type: "h2", id: "raisons", text: "Trois raisons de viser le monde entier" },
    { type: "h3", text: "La taille du marché" },
    {
      type: "p",
      text: "Une app publiée sur Google Play peut être trouvée presque partout dans le monde. Se limiter à un seul pays, c'est passer à côté de la majorité des utilisateurs potentiels.",
    },
    { type: "h3", text: "Le pouvoir d'achat" },
    {
      type: "p",
      text: "Google Play permet de fixer un prix différent pour chaque pays. Le prix d'un même abonnement change donc d'un pays à l'autre, et il est plus élevé là où le pouvoir d'achat l'est aussi.",
    },
    { type: "h3", text: "Les habitudes de paiement" },
    {
      type: "p",
      text: "En Afrique, on paie encore peu pour des abonnements dans les apps. Viser plus large, c'est aussi toucher des utilisateurs qui ont déjà cette habitude.",
    },
    { type: "h2", id: "chiffres", text: "Ce que disent mes ventes" },
    {
      type: "p",
      text: "J'ai relevé toutes les commandes de ma Play Console depuis avril 2026, en mettant de côté mes propres achats de test. Il reste **15 commandes payées**, réparties ainsi :",
    },
    {
      type: "table",
      head: ["Pays", "Commandes payées"],
      rows: [
        ["États-Unis", "7"],
        ["Australie", "3"],
        ["Royaume-Uni", "1"],
        ["Brésil", "1"],
        ["Mexique", "1"],
        ["Koweït", "1"],
        ["Zone euro", "1"],
      ],
      caption: "Commandes payées et traitées sur Google Play, d'avril à décembre 2026, hors achats de test.",
    },
    {
      type: "p",
      text: "Les sept commandes américaines rapportent environ 119 $ nets, soit **environ la moitié** de mes 238,96 $ de revenus Google Play. Et l'achat à vie de Health Log, le 14 décembre, m'a rapporté à lui seul 50,99 $ : plus que mes sept premiers mois réunis.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Attention aux achats de test",
      text: "Sur les 565 commandes enregistrées depuis avril, 486 étaient mes propres achats de test, à 0 $. Sans les mettre de côté, on croirait que presque tout vient de Côte d'Ivoire. J'en parle dans la prochaine partie.",
    },
    { type: "h2", id: "prix", text: "Ce que ce choix coûte" },
    { type: "h3", text: "Une concurrence mondiale" },
    {
      type: "p",
      text: "La concurrence est mondiale, elle aussi. On ne se mesure plus aux apps de son pays, mais à celles du monde entier.",
    },
    { type: "h3", text: "Des traductions pas toujours naturelles" },
    {
      type: "p",
      text: "Dans certaines langues, une traduction peut sonner bancale ou peu naturelle. Et une app qui paraît mal traduite inspire moins confiance : l'utilisateur a moins envie de payer. Les IA s'améliorent vite, mais ce n'est pas encore parfait. J'y reviens dans la partie consacrée à la traduction de mes fiches Play Store.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "Ce que j'en retiens",
      text: "Viser le monde entier, c'est plus d'utilisateurs possibles et des prix adaptés à chaque pays. En échange, il faut accepter une concurrence plus forte et soigner chaque langue.",
    },
    {
      type: "p",
      text: "Dans la prochaine partie : mes propres téléchargements et mes tests faussaient mes statistiques, et je ne m'en rendais pas compte.",
    },
  ],
  faq: [
    {
      question: "Faut-il viser le marché local ou le monde entier avec une app mobile ?",
      answer: "Cela dépend de l'app. Pour une app utile partout, viser le monde entier donne accès à un marché plus grand et à des utilisateurs qui paient davantage. Dans mon cas, mes ventes viennent des États-Unis, d'Australie, du Royaume-Uni, du Brésil, du Mexique, du Koweït et de la zone euro.",
    },
    {
      question: "Peut-on fixer un prix différent selon le pays sur Google Play ?",
      answer: "Oui. Google Play permet de définir un prix par pays pour les abonnements et les achats dans l'application.",
    },
    {
      question: "Quels sont les inconvénients de viser le monde entier ?",
      answer: "La concurrence est mondiale, et les traductions peuvent sonner peu naturelles dans certaines langues, ce qui peut réduire l'envie de payer.",
    },
  ],
};

export default content;
