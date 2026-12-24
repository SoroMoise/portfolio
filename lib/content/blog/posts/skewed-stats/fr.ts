import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Mes propres tests faussaient mes statistiques, et je ne m'en rendais pas compte",
  description: "Sur 565 commandes dans ma Play Console, 486 étaient mes propres achats de test. Comment mes téléphones et les robots de Google gonflaient mes chiffres, et comment je les exclus maintenant.",
  keyPoints: [
    "Sur les 565 commandes enregistrées dans ma Play Console d'avril à décembre 2026, 486 étaient mes propres achats de test : plus de 8 sur 10.",
    "Mes téléphones de test étaient comptés comme de vrais utilisateurs, ce qui gonflait les téléchargements, l'utilisation et les achats.",
    "Quand une nouvelle version est envoyée sur Google Play, les robots du rapport de pré-lancement installent l'app et la manipulent, ce qui ajoute encore de fausses données.",
    "L'alerte est venue d'un écart entre les achats de mon tableau de bord et ceux de RevenueCat, qui met les achats de test à part.",
    "Aujourd'hui, j'exclus mes comptes de test et les robots de Google, que je reconnais à leur identifiant, avant d'analyser mes chiffres.",
  ],
  body: [
    {
      type: "p",
      text: "J'ai cru que mes apps décollaient. En fait, c'était surtout moi qui les utilisais. Voici comment mes propres tests ont faussé mes statistiques, comment je m'en suis rendu compte, et ce que j'ai changé depuis.",
    },
    { type: "h2", id: "outil", text: "Un tableau de bord pour suivre mes apps" },
    {
      type: "p",
      text: "Avec 9 apps sur Google Play, les chiffres sont éparpillés entre plusieurs consoles. Je me suis donc créé un outil, **Apps Analyser**, qui regroupe au même endroit les données de Firebase, RevenueCat, Google Play, Google Analytics, Firestore et BigQuery. Un seul écran pour suivre les téléchargements, l'utilisation et les achats de chaque app.",
    },
    {
      type: "image",
      src: "/blog/skewed-stats/apps-analyser-fr.webp",
      width: 1200,
      height: 640,
      alt: "Schéma : six sources (Firebase, RevenueCat, Google Play, Google Analytics, Firestore et BigQuery) alimentent Apps Analyser, qui exclut mes téléphones de test et les robots de Google, pour ne garder que les chiffres réels : téléchargements, utilisation et achats.",
      caption: "Apps Analyser regroupe mes données, et en retire aujourd'hui mes tests et les robots de Google.",
    },
    { type: "h2", id: "illusion", text: "Des chiffres qui montaient trop bien" },
    {
      type: "p",
      text: "Sur certaines apps, les téléchargements et l'utilisation montaient fort. Je travaillais justement sur mes fiches Play Store (titres, icônes, descriptions), alors j'ai fait le lien : mes optimisations portaient enfin leurs fruits.",
    },
    { type: "h2", id: "alerte", text: "L'incohérence qui m'a alerté" },
    {
      type: "p",
      text: "Puis j'ai remarqué que les achats affichés dans Apps Analyser ne correspondaient pas à ceux de RevenueCat, l'outil qui gère les abonnements et les achats dans mes apps.",
    },
    {
      type: "p",
      text: "RevenueCat ne compte pas les achats de test dans ses graphiques : il les garde à part, dans ses données « sandbox ». Mon outil, lui, les additionnait aux vrais achats. En creusant, j'ai trouvé deux coupables.",
    },
    { type: "h2", id: "tests", text: "Premier coupable : mes téléphones de test" },
    {
      type: "p",
      text: "Quand on développe une app, on la teste sans arrêt : on l'installe, on la réinstalle, on vérifie chaque écran et on simule des achats pour s'assurer que le paiement fonctionne. Sur Google Play, ces achats de test ne coûtent rien, mais ils sont bien enregistrés comme des commandes. Et mes téléphones étaient comptés comme de vrais utilisateurs.",
    },
    {
      type: "table",
      head: ["App", "Mes achats de test"],
      rows: [
        ["[Currency Converter Offline](/fr/work/currency-converter-offline)", "260"],
        ["[Noise Remover](/fr/work/noise-remover)", "124"],
        ["[Deep Focus](/fr/work/deep-focus)", "48"],
        ["[BG Remover](/fr/work/background-eraser)", "40"],
        ["[Health Log](/fr/work/health-log)", "14"],
        ["**Total**", "**486**"],
      ],
      caption: "Mes propres achats de test, sur les 565 commandes enregistrées dans ma Play Console d'avril au 22 décembre 2026.",
    },
    {
      type: "p",
      text: "Plus de 8 commandes sur 10 venaient donc de moi. Comme ces achats étaient faits depuis la Côte d'Ivoire, en francs CFA, un simple classement par pays ferait croire que c'est mon premier marché. C'est l'inverse : mes vraies ventes viennent toutes de l'étranger, comme je l'explique dans [la partie précédente](/fr/blog/apps-pour-le-monde-entier).",
    },
    { type: "h2", id: "robots", text: "Deuxième coupable : les robots de Google" },
    {
      type: "p",
      text: "Quand on envoie une nouvelle version sur Google Play, Google lance automatiquement un **rapport de pré-lancement**, dès que son laboratoire a des appareils disponibles. Il installe l'app sur des appareils de son laboratoire de test, puis un robot la parcourt pendant plusieurs minutes : il tape du texte, touche les boutons, fait défiler les écrans, puis désinstalle l'app ([aide Google Play](https://support.google.com/googleplay/android-developer/answer/9842757)).",
    },
    {
      type: "p",
      text: "C'est très utile pour repérer des plantages avant les utilisateurs. Mais pour Firebase et Google Analytics, ces appareils ressemblent à de vrais utilisateurs : de nouvelles installations, des sessions, des écrans vus. Plus on envoie de versions, plus ces visites s'accumulent.",
    },
    { type: "h2", id: "exclure", text: "Comment je les exclus maintenant" },
    {
      type: "p",
      text: "Désormais, mes comptes de test et les robots de Google sont retirés avant toute analyse. Je les reconnais à leur identifiant, et je les filtre au moment où Apps Analyser regroupe les données. Le principe, en version simplifiée :",
    },
    {
      type: "code",
      language: "ts",
      code: `// Identifiants de mes téléphones de test et des appareils de test de Google
const excludedIds = new Set<string>([
  // ...
]);

// Seules les données des vrais utilisateurs sont analysées
const realEvents = events.filter((event) => !excludedIds.has(event.userId));`,
    },
    { type: "h3", text: "Repérer les appareils de test de Google dans l'app" },
    {
      type: "p",
      text: "Le rapport de pré-lancement s'appuie sur Firebase Test Lab. Sur Android, Test Lab expose un réglage système qui permet à l'app de savoir qu'elle tourne sur un de ses appareils ([documentation Firebase](https://firebase.google.com/docs/test-lab/android/android-studio)) :",
    },
    {
      type: "code",
      language: "kotlin",
      code: `val testLabSetting = Settings.System.getString(contentResolver, "firebase.test.lab")
if ("true" == testLabSetting) {
    // L'app tourne sur un appareil de test de Google :
    // on peut couper l'envoi des statistiques
}`,
    },
    {
      type: "p",
      text: "Selon des retours de développeurs, ce réglage ne serait pas toujours présent sur les appareils du rapport de pré-lancement. Filtrer côté données, par identifiant, reste donc le plus sûr : même si un robot n'est pas repéré dans l'app, il ne fausse pas les chiffres. Et si vos apps passent par votre propre serveur, Firebase publie aussi les plages d'adresses IP de ses appareils de test.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "Ce que j'en retiens",
      text: "Une statistique qui paraît trop belle mérite toujours une deuxième vérification. Depuis que j'exclus mes tests, mes chiffres sont moins flatteurs, mais au moins ils sont vrais.",
    },
    {
      type: "p",
      text: "Dans la prochaine partie : chaque nouvelle app me prend moins de temps que la précédente. Voici comment.",
    },
  ],
  faq: [
    {
      question: "Les achats de test comptent-ils dans les revenus Google Play ?",
      answer: "Non. Les achats de test ne sont pas facturés et ne rapportent rien. Mais ils apparaissent dans la gestion des commandes de la Play Console, et un outil qui additionne toutes les commandes les compte comme de vrais achats.",
    },
    {
      question: "Pourquoi des appareils inconnus utilisent-ils mon app juste après une mise à jour ?",
      answer: "Ce sont souvent les robots du rapport de pré-lancement de Google Play. Quand une nouvelle version est envoyée, Google installe l'app sur des appareils de test, s'il en a de disponibles, et la fait parcourir automatiquement pendant plusieurs minutes.",
    },
    {
      question: "Comment exclure les robots de Google de ses statistiques ?",
      answer: "Dans l'app, Android permet de détecter les appareils Firebase Test Lab grâce au réglage système firebase.test.lab. Côté données, le plus sûr est de filtrer ces appareils par leur identifiant avant toute analyse, comme pour ses propres téléphones de test.",
    },
    {
      question: "Pourquoi RevenueCat n'affiche-t-il pas les mêmes achats que mon tableau de bord ?",
      answer: "Les graphiques de RevenueCat ne montrent que les achats réels : les achats de test restent à part, dans les données « sandbox ». Si votre outil compte tout, l'écart vient souvent de là.",
    },
  ],
};

export default content;
