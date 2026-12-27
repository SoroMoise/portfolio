import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Chaque nouvelle app me prend moins de temps que la précédente : mon boilerplate React Native",
  description: "Comment j'ai tiré un boilerplate React Native de ma deuxième app, et pourquoi il s'améliore à chaque nouvelle app grâce à trois règles données à mes agents IA.",
  keyPoints: [
    "Mes deux premières apps sont parties d'un projet React Native vide, avant que j'utilise l'IA pour développer.",
    "Pour la troisième, j'ai tiré un boilerplate de ma deuxième app, Currency Converter Offline : rn-starter, public sur GitHub.",
    "Chaque nouvelle app part de ce modèle : onboarding, paywall, abonnements, pubs, statistiques, suivi des plantages, demande d'avis, 20 langues et site web sont déjà là.",
    "Trois règles, écrites dans les instructions de chaque projet, font remonter vers le boilerplate chaque bug corrigé et chaque composant utile.",
    "Du 26 juin au 21 décembre 2026, le boilerplate a reçu 461 commits et 62 pull requests fusionnées.",
  ],
  body: [
    {
      type: "p",
      text: "Chaque nouvelle app me prend moins de temps que la précédente. Le secret n'est pas de coder plus vite : je ne repars plus jamais de zéro, et chaque problème résolu dans une app profite aux suivantes. Voici comment c'est organisé.",
    },
    { type: "h2", id: "zero", text: "Mes deux premières apps, construites de zéro" },
    {
      type: "p",
      text: "Pour [Simpli Code](/fr/work/simpli-code) puis [Currency Converter Offline](/fr/work/currency-converter-offline), je suis parti d'un projet React Native vide, et j'ai tout construit depuis le début. C'était avant que j'utilise l'IA pour développer.",
    },
    { type: "h2", id: "boilerplate", text: "Un boilerplate tiré de ma deuxième app" },
    {
      type: "p",
      text: "Pour la troisième, j'ai compris que repartir de zéro à chaque fois allait me coûter beaucoup trop de temps. Le 26 juin 2026, j'ai donc copié Currency Converter Offline et retiré tout ce qui était propre au convertisseur : les devises, les taux de change, la calculatrice. Ce qui restait est devenu **rn-starter**, mon boilerplate, [public sur GitHub](https://github.com/SoroMoise/rn-starter).",
    },
    {
      type: "p",
      text: "Aujourd'hui, chaque nouvelle app part de ce modèle. Voici ce qu'elle reçoit dès le premier jour :",
    },
    {
      type: "list",
      items: [
        "**Monétisation** : un paywall RevenueCat qui affiche l'offre configurée sur le store, et des pubs AdMob (bannière, interstitiel, vidéo récompensée) derrière le formulaire de consentement de Google.",
        "**Suivi** : Firebase Analytics, Crashlytics pour les plantages, et Remote Config pour régler les pubs, le paywall et la version gratuite sans publier de mise à jour.",
        "**Expérience** : onboarding, thème clair et sombre, 20 langues, demande d'avis Google Play, mises à jour dans l'app et notifications locales.",
        "**Site web** : un site statique en français et en anglais, avec la politique de confidentialité et les conditions d'utilisation vers lesquelles l'app renvoie.",
        "**Publication** : un workflow qui envoie l'app sur la piste de test interne de Google Play quand une pull request marquée « release » est fusionnée.",
      ],
    },
    {
      type: "p",
      text: "Côté technique : Expo SDK 54, React Native 0.81, Expo Router, NativeWind, Zustand avec MMKV, TanStack Query, et un back-end optionnel sur Cloudflare Workers.",
    },
    { type: "h2", id: "regles", text: "Trois règles pour que le modèle s'améliore à chaque app" },
    {
      type: "p",
      text: "Un boilerplate figé vieillit vite. Le vrai gain vient de ce qui se passe ensuite. Tout mon code est désormais écrit avec des agents IA, et les instructions de chaque projet (son fichier CLAUDE.md) contiennent le lien du boilerplate et trois règles :",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Quand l'agent corrige un bug qui peut aussi exister dans le boilerplate, il crée une issue sur GitHub, avec tous les détails.",
        "Si d'autres apps déjà en ligne peuvent avoir le même bug, il crée aussi une issue dans leur dépôt.",
        "Quand une app gagne un composant ou une fonctionnalité utile aux autres, une issue est aussi créée sur le boilerplate.",
      ],
    },
    {
      type: "p",
      text: "Ensuite, dans une nouvelle conversation, l'agent traite ces issues : il met à jour le boilerplate, puis corrige les apps concernées. C'est pour ça que chaque issue doit contenir tous les détails : la nouvelle conversation part de l'issue seule, sans le contexte de départ.",
    },
    {
      type: "image",
      src: "/blog/rn-starter-boilerplate/cycle-fr.webp",
      width: 1200,
      height: 500,
      alt: "Schéma en quatre étapes : une app en production, où un bug est corrigé ou un composant ajouté ; une issue GitHub sur le boilerplate et sur les apps concernées ; une nouvelle conversation où l'agent met à jour le boilerplate puis corrige les apps ; la prochaine app, qui part du boilerplate à jour. Une flèche ramène à la première étape.",
      caption: "Chaque app nourrit le boilerplate, et chaque nouvelle app part du boilerplate à jour.",
    },
    { type: "h2", id: "exemple", text: "Un exemple réel : l'abonné qui retombait en version gratuite" },
    {
      type: "p",
      text: "En décembre, un bug est apparu en production sur une de mes apps : un utilisateur dont l'abonnement venait de se renouveler pouvait retrouver l'app en version gratuite, alors qu'il payait. Il voyait les pubs, les limites et le paywall, jusqu'à ce qu'il quitte l'app et y revienne.",
    },
    {
      type: "p",
      text: "La cause : au lancement, le SDK de RevenueCat répond d'abord avec ce qu'il a en cache. Quand ce cache a plus de 3 jours et que l'abonnement s'est renouvelé entre-temps, il contient encore l'ancienne date d'expiration, et l'abonnement passe pour expiré. Le SDK va bien chercher la réponse à jour, mais il ne la transmet qu'aux écouteurs enregistrés avec `addCustomerInfoUpdateListener`. L'app n'en avait aucun.",
    },
    { type: "p", text: "Le correctif tient en quelques lignes :" },
    {
      type: "code",
      language: "ts",
      code: `// services/api/purchaseService.ts
onCustomerInfoUpdate(listener: (customerInfo: CustomerInfo) => void): () => void {
  Purchases.addCustomerInfoUpdateListener(listener)
  return () => {
    Purchases.removeCustomerInfoUpdateListener(listener)
  }
},

// providers/SubscriptionProvider.tsx, avant l'effet qui démarre le store
useEffect(() => purchaseService.onCustomerInfoUpdate(applyCustomerInfo), [applyCustomerInfo])`,
    },
    {
      type: "p",
      text: "Le bug a été repéré sur une seule app, mais le même code vit dans toutes celles créées à partir du boilerplate. L'agent a donc ouvert [une issue sur rn-starter](https://github.com/SoroMoise/rn-starter/issues/64), avec la cause, le correctif, les pièges à éviter et les vérifications à faire à la main. Les prochaines apps en profiteront dès le départ.",
    },
    {
      type: "p",
      text: "Autre exemple, côté fonctionnalité : pour Noise Remover, j'ai préparé une étiquette « test » qui envoie une pull request encore ouverte sur la piste de test interne de Google Play, pour l'essayer sur un téléphone avant de la fusionner. [Une autre issue](https://github.com/SoroMoise/rn-starter/issues/65) la reprend pour le boilerplate, avec tout le code nécessaire.",
    },
    { type: "h2", id: "resultat", text: "Ce que ça change" },
    {
      type: "stats",
      items: [
        { value: "461", label: "commits en 6 mois" },
        { value: "62", label: "pull requests fusionnées" },
        { value: "20", label: "langues prêtes dès le départ" },
      ],
    },
    {
      type: "p",
      text: "Un problème ne se résout qu'une seule fois. Du 26 juin au 21 décembre 2026, le boilerplate a reçu 461 commits, et chaque nouvelle app hérite de toutes ces améliorations dès le premier jour. C'est pour ça que chacune me prend moins de temps que la précédente.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "Ce que j'en retiens",
      text: "Ne résolvez jamais deux fois le même problème : notez-le là où votre prochaine app le trouvera.",
    },
    {
      type: "p",
      text: "Dans la prochaine partie : j'ai traduit la fiche Play Store de mes apps en plus de 80 langues, et pas avec Google Traduction. Je vous montre l'outil que j'utilise.",
    },
  ],
  faq: [
    {
      question: "Qu'est-ce qu'un boilerplate ?",
      answer: "Un projet de départ qui contient déjà ce que toutes vos apps partagent : navigation, paiements, publicité, statistiques, traductions. On le copie pour démarrer une nouvelle app, au lieu de partir d'un projet vide.",
    },
    {
      question: "Pourquoi tirer son boilerplate d'une app déjà publiée ?",
      answer: "Son code a déjà tourné en production : le paywall, les pubs et les statistiques ont rencontré de vrais utilisateurs et les règles du store. Il ne reste qu'à retirer ce qui est propre à l'app d'origine.",
    },
    {
      question: "Comment éviter qu'un même bug revienne dans plusieurs apps ?",
      answer: "En le signalant là où vit le code partagé. Dans mes projets, un bug corrigé qui peut exister ailleurs donne une issue sur le boilerplate et sur les apps déjà en ligne concernées, avec assez de détails pour être corrigé dans une nouvelle conversation.",
    },
    {
      question: "rn-starter est-il gratuit ?",
      answer: "Oui. Le dépôt est public sur GitHub, sous licence MIT.",
    },
  ],
};

export default content;
