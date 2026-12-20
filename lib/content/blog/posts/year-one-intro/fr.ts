import type { PostContent } from "../../types";

const content: PostContent = {
  title: "1 an, 9 applications et 255 $ gagnés : mon retour d'expérience",
  description: "Pendant 7 mois, mes applications m'ont rapporté 27 $. Puis tout a bougé. Les vrais chiffres d'une année sur Google Play, et le programme d'une série en 11 parties.",
  keyPoints: [
    "En un an, j'ai publié 9 applications Android sous le nom Codeur d'Ivoire : 7 sont disponibles sur Google Play et 2 sont encore en test.",
    "Elles m'ont rapporté un peu plus de 255 $ au total : 238,96 $ de ventes sur Google Play, commission déduite, et 16,29 € de publicité AdMob.",
    "D'avril à octobre 2026, mes applications ont rapporté 27 $ ; novembre et les 19 premiers jours de décembre en ont rapporté 212 $.",
    "Sur les 28 derniers jours, deux applications font presque tout le chiffre : Health Log avec 133 $ et Noise Remover avec 73 $.",
    "Cet article ouvre une série en 11 parties : publication, statistiques, traduction, publicité, paiements, revenus et sites web.",
  ],
  body: [
    {
      type: "p",
      text: "Il y a un an, je me suis lancé dans le développement d'applications mobiles. Aujourd'hui, j'en ai 9 sur Google Play, publiées sous le nom Codeur d'Ivoire. Pendant 7 mois, elles ne m'ont presque rien rapporté. Plus d'une fois, j'ai eu envie d'arrêter. Et puis, entre novembre et décembre, les choses ont enfin commencé à bouger.",
    },
    {
      type: "stats",
      items: [
        { value: "9", label: "applications publiées en un an" },
        { value: "255 $", label: "gagnés au total" },
        { value: "27 $", label: "en 7 mois, d'avril à octobre" },
        { value: "135 $", label: "du 1er au 19 décembre" },
      ],
    },
    {
      type: "p",
      text: "Cet article ouvre une série en 11 parties. J'y pose les vrais chiffres, je présente mes applications, et je donne le programme des 10 articles qui suivent.",
    },
    { type: "h2", id: "chiffres", text: "Les chiffres, sans arrondir" },
    {
      type: "p",
      text: "Mes revenus viennent de deux sources : les **achats dans les applications** sur Google Play, et la **publicité** affichée avec AdMob. Voici ce que Google Play m'a rapporté, mois par mois, une fois sa commission retirée :",
    },
    {
      type: "table",
      head: ["Mois (2026)", "Google Play, net"],
      rows: [
        ["Avril", "1,68 $"],
        ["Mai", "0 $"],
        ["Juin", "0 $"],
        ["Juillet", "12,05 $"],
        ["Août", "12,94 $"],
        ["Septembre", "0 $"],
        ["Octobre", "0 $"],
        ["Novembre", "76,82 $"],
        ["Décembre (du 1er au 19)", "135,47 $"],
        ["**Total**", "**238,96 $**"],
      ],
      caption: "Revenus Google Play par mois, en dollars américains, commission de Google déduite.",
    },
    {
      type: "p",
      text: "À ces 238,96 $ s'ajoutent 16,29 € de publicité AdMob jusqu'à fin novembre, ce qui fait un peu plus de 255 $ au total. La publicité pèse donc très peu : presque tout vient des achats dans les applications.",
    },
    {
      type: "p",
      text: "Le tableau dit l'essentiel. Sept mois presque à plat, puis deux mois qui font à eux seuls près de 90 % des ventes. Sur les 28 derniers jours, deux applications font presque tout le chiffre : **Health Log** a rapporté 133 $ et **Noise Remover** 73 $. Et ce n'est pas celle qui a le plus de téléchargements qui rapporte le plus. J'y reviendrai.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Cet argent, je ne l'ai pas encore touché",
      text: "Google ne m'a encore rien versé. Le compte bancaire lié à mes paiements a été clôturé, et deux virements ont été refusés en décembre. Je raconte tout dans la partie consacrée aux paiements.",
    },
    { type: "h2", id: "applications", text: "Mes 9 applications" },
    {
      type: "p",
      text: "Sept sont disponibles pour tous sur Google Play, deux sont encore en test :",
    },
    {
      type: "list",
      items: [
        "[Health Log](/fr/work/health-log) : le carnet de mesures de toute la famille (tension, glycémie), gardé sur le téléphone.",
        "[Noise Remover](/fr/work/noise-remover) : retire le bruit de fond d'un enregistrement de voix, directement sur le téléphone.",
        "[Tarifo](/fr/work/tarifo) : des devis et des factures pour artisans et indépendants, faits sur place.",
        "[Deep Focus](/fr/work/deep-focus) : bloque les applications et les sites qui distraient, le temps d'une session.",
        "[BG Remover](/fr/work/background-eraser) : le détourage photo par IA, sans que la photo quitte le téléphone.",
        "[Currency Converter Offline](/fr/work/currency-converter-offline) : 148 devises, avec ou sans réseau.",
        "[Simpli Code](/fr/work/simpli-code) : les codes USSD et Mobile Money, exécutés en un appui.",
        "Recipe Binder : pour garder ses recettes et planifier ses repas. En test fermé.",
        "Reading Tracker : pour suivre ses lectures. En test interne.",
      ],
    },
    { type: "h2", id: "pourquoi", text: "Pourquoi je partage tout ça" },
    {
      type: "p",
      text: "255 $ en un an, ce n'est pas une fortune, et je ne suis pas là pour vous vendre une méthode. Mais en publiant ces applications, j'ai appris beaucoup de choses que personne ne m'avait dites, et souvent à mes dépens : les testeurs à trouver avant d'avoir le droit de publier, les statistiques faussées par mes propres tests, une campagne de pub bloquée dans 9 pays sur 17, des paiements qui n'arrivent pas.",
    },
    {
      type: "p",
      text: "J'écris pour les développeurs qui hésitent à se lancer, et pour ceux qui ont déjà publié et se demandent pourquoi rien ne bouge. Je donne les vrais chiffres, même quand ils ne sont pas flatteurs.",
    },
    { type: "h2", id: "programme", text: "Le programme des 10 prochaines parties" },
    {
      type: "list",
      ordered: true,
      items: [
        "Trouver 12 testeurs pour avoir le droit de publier",
        "Pourquoi j'ai choisi de créer des apps pour le monde entier, et pas seulement pour la Côte d'Ivoire ou l'Afrique",
        "Mes propres téléchargements et mes tests faussaient mes statistiques, et je ne m'en rendais pas compte",
        "Chaque nouvelle app me prend moins de temps que la précédente. Voici comment",
        "J'ai traduit la fiche Play Store de mes apps en plus de 80 langues, et pas avec Google Traduction. Je vous montre l'outil que j'utilise",
        "J'ai payé pour faire la pub d'une de mes apps dans 17 pays. Google m'en a bloqué 9, je vous explique pourquoi",
        "Google me doit plus de 238 $ et je ne peux pas les toucher",
        "Ce que rapporte vraiment chacune de mes apps, et ce que j'ai changé pour que les revenus décollent",
        "Un site web pour chaque app : ce que ça coûte, ce que ça rapporte, et est-ce que ça vaut vraiment le coup ?",
        "Et maintenant ? Ce que je prévois pour les 3, 6 et 12 prochains mois",
      ],
    },
    {
      type: "p",
      text: "Chaque partie a une version courte sur LinkedIn et une version longue ici, avec des captures et les détails techniques.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Pour suivre la série",
      text: "Abonnez-vous au [flux RSS du blog](/fr/blog/rss.xml) ou suivez-moi sur [LinkedIn](https://www.linkedin.com/in/soro-colotcholoman-mo%C3%AFse-9756b8188). Et si un sujet vous intéresse plus que les autres, dites-le-moi : je le développerai davantage.",
    },
    {
      type: "p",
      text: "En attendant, toutes mes applications sont sur [ma page Google Play](https://play.google.com/store/apps/dev?id=4666757015702442188).",
    },
  ],
  faq: [
    {
      question: "Combien rapporte une application mobile la première année ?",
      answer: "Cela dépend énormément de l'application. Dans mon cas, 9 applications ont rapporté un peu plus de 255 $ en un an, et près de 90 % des ventes Google Play sont arrivées sur les deux derniers mois.",
    },
    {
      question: "Combien de temps faut-il pour qu'une application commence à rapporter ?",
      answer: "Pour moi, environ 7 mois : d'avril à octobre 2026, mes applications ont rapporté 27 $ au total, avant que les revenus décollent en novembre.",
    },
    {
      question: "La publicité AdMob rapporte-t-elle beaucoup ?",
      answer: "Pas avec peu d'utilisateurs : AdMob m'a rapporté 16,29 € jusqu'à fin novembre, contre 238,96 $ d'achats dans les applications sur Google Play.",
    },
  ],
};

export default content;
