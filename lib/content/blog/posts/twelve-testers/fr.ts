import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Trouver 12 testeurs pour avoir le droit de publier sur Google Play",
  description: "Pour publier sur Google Play, il faut 12 testeurs pendant 14 jours. Les proches, des testeurs payés, puis l'échange entre développeurs : ce que chaque méthode m'a coûté et appris.",
  keyPoints: [
    "Un compte développeur personnel Google Play créé après le 13 novembre 2023 doit faire un test fermé avec au moins 12 testeurs inscrits pendant 14 jours d'affilée avant de publier une app.",
    "Pour ma première app, Simpli Code, j'ai demandé à mes collègues et à mes frères.",
    "Pour la deuxième, Currency Converter Offline, j'ai payé des testeurs sur une application de tests spécialisée : 11 000 FCFA.",
    "Pour la troisième, BG Remover, j'ai utilisé Testers Community : je teste 3 apps d'autres développeurs, puis la communauté teste la mienne, gratuitement.",
    "L'échange gratuit entre développeurs suffit à débloquer la publication, mais il n'apporte aucun retour sur l'app.",
  ],
  body: [
    {
      type: "p",
      text: "Avant de pouvoir publier une app sur Google Play avec un compte développeur personnel, il faut passer par un test fermé : au moins **12 testeurs**, inscrits pendant **14 jours d'affilée**. Quand on publie seul, c'est souvent le premier vrai obstacle. Voici comment je l'ai franchi pour mes trois premières apps, et ce que chaque méthode m'a appris.",
    },
    { type: "h2", id: "regle", text: "La règle : 12 testeurs, 14 jours" },
    {
      type: "p",
      text: "Google impose cette étape aux comptes développeur personnels créés après le 13 novembre 2023. Au moment de demander l'accès à la production, au moins 12 testeurs doivent être inscrits au test fermé, et l'être restés sans interruption pendant les 14 jours précédents. On demande ensuite cet accès en répondant à quelques questions sur le test, sur l'app et sur sa préparation. Tant que ce n'est pas fait, personne ne peut trouver l'app sur le Play Store.",
    },
    {
      type: "p",
      text: "Le détail est sur [la page d'aide de Google Play](https://support.google.com/googleplay/android-developer/answer/14151465?hl=fr).",
    },
    {
      type: "callout",
      variant: "warning",
      title: "14 jours d'affilée, pas 14 jours au total",
      text: "Si un testeur se désinscrit et que vous passez sous 12, les 14 jours ne sont plus continus. Mieux vaut inscrire quelques testeurs de plus que le minimum.",
    },
    { type: "h2", id: "proches", text: "Première app, Simpli Code : les proches" },
    {
      type: "p",
      text: "Pour [Simpli Code](/fr/work/simpli-code), ma première app, j'ai fait comme beaucoup : j'ai demandé autour de moi. Mes collègues, mes frères, des personnes que je connaissais. Ça a marché, j'ai eu mes 12 testeurs.",
    },
    {
      type: "p",
      text: "Mais j'ai compris une chose : nos proches ne sont pas la cible de nos apps. Ils les installent pour nous faire plaisir, pas parce qu'ils en ont besoin. Et redemander la même faveur à chaque nouvelle app devient vite gênant.",
    },
    { type: "h2", id: "payes", text: "Deuxième app, Currency Converter Offline : des testeurs payés" },
    {
      type: "p",
      text: "Pour [Currency Converter Offline](/fr/work/currency-converter-offline), je me voyais mal solliciter encore les mêmes personnes. J'ai donc payé des testeurs sur une application de tests spécialisée. Le test fermé m'a coûté **11 000 FCFA**.",
    },
    {
      type: "p",
      text: "C'est la solution la plus simple : on paie, et on n'a plus à chercher ses testeurs. Mais il faut repayer à chaque nouvelle app.",
    },
    { type: "h2", id: "echange", text: "Troisième app, BG Remover : l'échange entre développeurs" },
    {
      type: "p",
      text: "Pour [BG Remover](/fr/work/background-eraser), j'ai découvert [Testers Community](https://play.google.com/store/apps/details?id=com.testerscommunity), une application de tests communautaires entre développeurs. Le principe est simple :",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Je teste 3 apps d'autres développeurs.",
        "En échange, je peux soumettre la mienne à la communauté.",
        "D'autres développeurs l'installent à leur tour, jusqu'à atteindre les 12 testeurs.",
      ],
    },
    {
      type: "p",
      text: "C'est gratuit, et ça marche. Depuis que je l'ai découverte, je n'ai plus jamais payé pour un test fermé : c'est elle que j'utilise.",
    },
    { type: "h2", id: "revers", text: "Le revers : aucun retour" },
    {
      type: "p",
      text: "La version gratuite a une limite : personne ne m'a jamais fait de retour. Les testeurs sont des développeurs qui, comme moi, installent l'app, l'ouvrent et la referment, juste pour valider leurs propres tests. Ils remplissent la condition de Google, mais ils ne testent pas vraiment l'app.",
    },
    {
      type: "p",
      text: "Testers Community propose aussi une version payante, à 11 000 FCFA, avec des testeurs dédiés qui font des retours au fur et à mesure. Je ne l'ai pas encore essayée.",
    },
    {
      type: "table",
      head: ["Méthode", "Utilisée pour", "Coût", "À savoir"],
      rows: [
        ["Les proches", "Simpli Code", "Gratuit", "Gênant de redemander à chaque nouvelle app"],
        ["Testeurs payés", "Currency Converter Offline", "11 000 FCFA", "À repayer à chaque nouvelle app"],
        ["Échange entre développeurs", "BG Remover et les suivantes", "Gratuit", "Aucun retour sur l'app"],
        ["Option payante de Testers Community", "Pas encore essayée", "11 000 FCFA", "Des testeurs dédiés qui font des retours"],
      ],
      caption: "Les trois méthodes que j'ai utilisées pour atteindre 12 testeurs, et l'option payante que je n'ai pas encore testée.",
    },
    { type: "h2", id: "lecon", text: "Ce que j'en retiens" },
    {
      type: "callout",
      variant: "lesson",
      title: "Les 12 testeurs, c'est le ticket d'entrée, pas un vrai test",
      text: "Le test fermé sert à débloquer la publication. Pour savoir si votre app plaît, il faut des gens qui prennent le temps de l'utiliser.",
    },
    {
      type: "p",
      text: "Il existe d'autres applications qui proposent le même échange entre développeurs. Testers Community est la seule que j'ai essayée, et elle marche pour moi.",
    },
    {
      type: "p",
      text: "Dans la prochaine partie : pourquoi j'ai choisi de créer des apps pour le monde entier, et pas seulement pour la Côte d'Ivoire ou l'Afrique.",
    },
  ],
  faq: [
    {
      question: "Combien de testeurs faut-il pour publier une app sur Google Play ?",
      answer: "Avec un compte développeur personnel créé après le 13 novembre 2023, au moins 12 testeurs doivent être inscrits au test fermé, sans interruption pendant les 14 jours qui précèdent la demande d'accès à la production.",
    },
    {
      question: "Où trouver 12 testeurs gratuitement ?",
      answer: "Les applications d'échange entre développeurs, comme Testers Community, permettent de tester les apps des autres en échange de testeurs pour la sienne. C'est gratuit, mais dans mon cas, aucun de ces testeurs ne m'a fait de retour.",
    },
    {
      question: "Combien coûtent des testeurs payés ?",
      answer: "Pour ma deuxième app, j'ai payé 11 000 FCFA sur une application de tests spécialisée. L'option payante de Testers Community, avec des testeurs dédiés qui font des retours, coûte aussi 11 000 FCFA.",
    },
  ],
};

export default content;
