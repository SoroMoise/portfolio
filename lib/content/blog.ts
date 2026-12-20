import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale, Localized } from "@/lib/i18n/config";
import { getProject } from "./projects";
import { draftSlugs, publishedSlugs, type PostId } from "./blog-slugs";

const postSlugs: Record<PostId, Localized<string>> = { ...publishedSlugs, ...draftSlugs };

/**
 * An image of a post, stored in `public/blog/<post-id>/`. Images are served as
 * they are (`images.unoptimized`), so size and compress them before adding
 * them, and give their real `width` and `height`: they reserve the space the
 * image takes before it loads. `alt` describes what the image shows, for
 * someone who cannot see it; it is required, never an empty string.
 */
export type PostImage = {
  src: `/blog/${string}`;
  alt: string;
  width: number;
  height: number;
};

/** Two, three or four of a kind: what a gallery or a row of key figures holds. */
type TwoToFour<T> = [T, T] | [T, T, T] | [T, T, T, T];

/**
 * The languages the code blocks are highlighted in, loaded once at build time.
 * Add one here (a Shiki language id) before using it in a post.
 */
export const codeLanguages = [
  "ts",
  "tsx",
  "js",
  "jsx",
  "json",
  "bash",
  "kotlin",
  "java",
  "swift",
  "dart",
  "cpp",
  "css",
  "html",
  "xml",
  "yaml",
  "toml",
  "groovy",
  "sql",
  "diff",
  "markdown",
  "text",
] as const;

export type CodeLanguage = (typeof codeLanguages)[number];

export const calloutVariants = ["tip", "warning", "mistake", "lesson"] as const;
export type CalloutVariant = (typeof calloutVariants)[number];

export type Stat = { value: string; label: string };

/**
 * Inline text inside a block understands four marks, nothing more: `code` in
 * backticks, **bold**, *italic* and [a label](/fr/work/tarifo) links. Bold,
 * italic and link labels can hold other marks. A link that starts with `/`
 * stays on the site; any other opens the external page.
 */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string }
  | {
      type: "code";
      language: CodeLanguage;
      code: string;
      /** Shown in the block's header instead of the language. */
      filename?: string;
      /** Line numbers to highlight, counted from 1. */
      highlight?: number[];
    }
  | ({
      type: "image";
      caption?: string;
      /** Wider than the text column, from `lg` up. */
      wide?: boolean;
    } & PostImage)
  | {
      type: "gallery";
      /** Side by side from `sm` up, a horizontal strip below: phone screenshots in portrait. */
      images: TwoToFour<PostImage>;
      caption?: string;
      wide?: boolean;
    }
  | { type: "callout"; variant: CalloutVariant; title: string; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "stats"; items: TwoToFour<Stat> }
  /** A card for one of the apps in `projects.ts`, by its slug. */
  | { type: "appCard"; project: string }
  | {
      type: "youtube";
      /** The video id, the `v` of `youtube.com/watch?v=…`. */
      id: string;
      title: string;
      /** Start time in seconds. */
      start?: number;
      /** A local thumbnail instead of YouTube's own (`hqdefault.jpg`). */
      poster?: Omit<PostImage, "alt">;
    }
  | { type: "divider" };

export type FaqItem = { question: string; answer: string };

/**
 * A post's cover: the same file in every language, its description in each.
 * JPEG or PNG only, because it is also the post's preview on social networks
 * and LinkedIn does not reliably show a WebP one.
 */
export type PostCover = Omit<PostImage, "alt" | "src"> & {
  src: `/blog/${string}.${"jpg" | "jpeg" | "png"}`;
  alt: Localized<string>;
};

/**
 * Series a post can belong to. The title is what the series navigation shows,
 * in each language.
 */
export const series = {
  "mobile-apps-year-one": {
    title: {
      fr: "1 an, 9 applications mobiles : mon retour d'expérience",
      en: "One year, nine mobile apps: what I learned",
    },
  },
  "blocks-preview": {
    title: { fr: "Série de démonstration", en: "Demo series" },
  },
} satisfies Record<string, { title: Localized<string> }>;

export type SeriesId = keyof typeof series;

type PostSource = {
  /** Key into `postSlugs`, which holds the URL slug for each language. */
  id: PostId;
  /** ISO dates, `YYYY-MM-DD`. */
  published: string;
  updated?: string;
  tags: string[];
  /**
   * Shown by `next dev` only: a draft is left out of the production build,
   * from its page to the list, the sitemap, the RSS feeds and `/llms.txt`.
   */
  draft?: boolean;
  /** Slug of the project in `projects.ts` the post is about, if any. */
  project?: string;
  /**
   * Shown at the top of the post and on its row in the list, and used as its
   * Open Graph image. Best at 1200 × 630, the size social networks crop to.
   */
  cover?: PostCover;
  /** Part `part` of `total` in one of the `series` above. */
  series?: { id: SeriesId; part: number; total: number };
  title: Localized<string>;
  /** The excerpt on the list, the meta description and the lead of the post. */
  description: Localized<string>;
  /**
   * "Key points", shown above the body. Each one is a full sentence that
   * stands on its own, so a search snippet or an answer engine can quote it
   * without the paragraph around it.
   */
  keyPoints: Localized<string[]>;
  body: Localized<PostBlock[]>;
  /** Questions people actually ask, answered in a sentence or two. Also emitted as `FAQPage`. */
  faq?: Localized<FaqItem[]>;
};

export type Post = PostSource & { slug: Localized<string> };

const sources: PostSource[] = [
  {
    id: "year-one-intro",
    published: "2026-12-20",
    tags: ["Google Play", "React Native", "Indie dev", "AdMob"],
    series: { id: "mobile-apps-year-one", part: 1, total: 11 },
    title: {
      fr: "1 an, 9 applications et 255 $ gagnés : mon retour d'expérience",
      en: "One year, nine apps and $255 earned: what I learned",
    },
    description: {
      fr: "Pendant 7 mois, mes applications m'ont rapporté 27 $. Puis tout a bougé. Les vrais chiffres d'une année sur Google Play, et le programme d'une série en 11 parties.",
      en: "For 7 months, my apps earned me $27. Then things started to move. The real numbers from a year on Google Play, and the plan for an 11-part series.",
    },
    keyPoints: {
      fr: [
        "En un an, j'ai publié 9 applications Android sous le nom Codeur d'Ivoire : 7 sont disponibles sur Google Play et 2 sont encore en test.",
        "Elles m'ont rapporté un peu plus de 255 $ au total : 238,96 $ de ventes sur Google Play, commission déduite, et 16,29 € de publicité AdMob.",
        "D'avril à octobre 2026, mes applications ont rapporté 27 $ ; novembre et les 19 premiers jours de décembre en ont rapporté 212 $.",
        "Sur les 28 derniers jours, deux applications font presque tout le chiffre : Health Log avec 133 $ et Noise Remover avec 73 $.",
        "Cet article ouvre une série en 11 parties : publication, statistiques, traduction, publicité, paiements, revenus et sites web.",
      ],
      en: [
        "In one year, I published 9 Android apps under the name Codeur d'Ivoire: 7 are live on Google Play and 2 are still in testing.",
        "They earned me a little over $255 in total: $238.96 in Google Play sales after Google's fee, and €16.29 in AdMob ads.",
        "From April to October 2026, my apps earned $27; November and the first 19 days of December brought in $212.",
        "Over the last 28 days, two apps made almost all of it: Health Log with $133 and Noise Remover with $73.",
        "This post opens an 11-part series: publishing, analytics, translation, ads, payouts, revenue and websites.",
      ],
    },
    body: {
      fr: [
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
      en: [
        {
          type: "p",
          text: "A year ago, I started building mobile apps. Today, I have 9 on Google Play, published under the name Codeur d'Ivoire. For 7 months, they earned me almost nothing. More than once, I felt like quitting. Then, between November and December, things finally started to move.",
        },
        {
          type: "stats",
          items: [
            { value: "9", label: "apps published in a year" },
            { value: "$255", label: "earned in total" },
            { value: "$27", label: "in 7 months, April to October" },
            { value: "$135", label: "from December 1 to 19" },
          ],
        },
        {
          type: "p",
          text: "This post opens an 11-part series. It lays out the real numbers, introduces my apps, and gives the plan for the 10 posts that follow.",
        },
        { type: "h2", id: "numbers", text: "The numbers, unrounded" },
        {
          type: "p",
          text: "My revenue comes from two sources: **in-app purchases** on Google Play, and **ads** shown through AdMob. Here is what Google Play earned me, month by month, after its fee:",
        },
        {
          type: "table",
          head: ["Month (2026)", "Google Play, net"],
          rows: [
            ["April", "$1.68"],
            ["May", "$0"],
            ["June", "$0"],
            ["July", "$12.05"],
            ["August", "$12.94"],
            ["September", "$0"],
            ["October", "$0"],
            ["November", "$76.82"],
            ["December (1 to 19)", "$135.47"],
            ["**Total**", "**$238.96**"],
          ],
          caption: "Google Play revenue by month, in US dollars, after Google's fee.",
        },
        {
          type: "p",
          text: "On top of that $238.96 come €16.29 of AdMob ads up to the end of November, which makes a little over $255 in total. Ads weigh very little: almost everything comes from in-app purchases.",
        },
        {
          type: "p",
          text: "The table says it all. Seven nearly flat months, then two months that bring in close to 90% of sales on their own. Over the last 28 days, two apps made almost all of it: **Health Log** earned $133 and **Noise Remover** $73. And the one with the most downloads is not the one that earns the most. More on that later.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "I haven't been paid this money yet",
          text: "Google hasn't paid me anything so far. The bank account tied to my payouts was closed, and two transfers were declined in December. I tell the whole story in the part about payouts.",
        },
        { type: "h2", id: "apps", text: "My 9 apps" },
        {
          type: "p",
          text: "Seven are live for everyone on Google Play, two are still in testing:",
        },
        {
          type: "list",
          items: [
            "[Health Log](/en/work/health-log): a health log for the whole household (blood pressure, blood sugar), kept on the phone.",
            "[Noise Remover](/en/work/noise-remover): removes background noise from a voice recording, right on the phone.",
            "[Tarifo](/en/work/tarifo): estimates and invoices for tradespeople and freelancers, made on site.",
            "[Deep Focus](/en/work/deep-focus): blocks distracting apps and websites for as long as a session runs.",
            "[BG Remover](/en/work/background-eraser): AI photo cutouts, without the photo ever leaving the phone.",
            "[Currency Converter Offline](/en/work/currency-converter-offline): 148 currencies, signal or not.",
            "[Simpli Code](/en/work/simpli-code): USSD and Mobile Money codes, one tap away.",
            "Recipe Binder: to save recipes and plan meals. In closed testing.",
            "Reading Tracker: to keep track of what you read. In internal testing.",
          ],
        },
        { type: "h2", id: "why", text: "Why I'm sharing all this" },
        {
          type: "p",
          text: "$255 in a year is not a fortune, and I'm not here to sell you a method. But publishing these apps taught me a lot that nobody had told me, often the hard way: the testers you need before you're allowed to publish, analytics skewed by my own testing, an ad campaign blocked in 9 countries out of 17, payouts that never arrive.",
        },
        {
          type: "p",
          text: "I'm writing for developers who are thinking about getting started, and for those who have already published and wonder why nothing is happening. I give the real numbers, even when they don't look good.",
        },
        { type: "h2", id: "plan", text: "The plan for the next 10 parts" },
        {
          type: "list",
          ordered: true,
          items: [
            "Finding 12 testers just to be allowed to publish",
            "Why I chose to build apps for the whole world, not just for Côte d'Ivoire or Africa",
            "My own downloads and testing were skewing my analytics, and I didn't notice",
            "Each new app takes me less time than the last one. Here's how",
            "I translated my apps' Play Store listings into more than 80 languages, and not with Google Translate. I'll show you the tool I use",
            "I paid to advertise one of my apps in 17 countries. Google blocked 9 of them, and I'll explain why",
            "Google owes me more than $238 and I can't get it",
            "What each of my apps really earns, and what I changed to make revenue take off",
            "A website for every app: what it costs, what it brings in, and is it really worth it?",
            "What's next? My plans for the next 3, 6 and 12 months",
          ],
        },
        {
          type: "p",
          text: "Each part has a short version on LinkedIn and a long one here, with screenshots and the technical details.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "To follow the series",
          text: "Subscribe to the [blog's RSS feed](/en/blog/rss.xml) or follow me on [LinkedIn](https://www.linkedin.com/in/soro-colotcholoman-mo%C3%AFse-9756b8188). And if one topic interests you more than the others, tell me: I'll go deeper into it.",
        },
        {
          type: "p",
          text: "In the meantime, all my apps are on [my Google Play page](https://play.google.com/store/apps/dev?id=4666757015702442188).",
        },
      ],
    },
    faq: {
      fr: [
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
      en: [
        {
          question: "How much does a mobile app earn in its first year?",
          answer: "It depends enormously on the app. In my case, 9 apps earned a little over $255 in a year, and close to 90% of Google Play sales came in the last two months.",
        },
        {
          question: "How long does it take for an app to start earning?",
          answer: "For me, about 7 months: from April to October 2026, my apps earned $27 in total, before revenue took off in November.",
        },
        {
          question: "Do AdMob ads earn much?",
          answer: "Not with few users: AdMob earned me €16.29 up to the end of November, against $238.96 of in-app purchases on Google Play.",
        },
      ],
    },
  },
  {
    id: "tarifo-launch",
    published: "2026-12-18",
    tags: ["React Native", "Expo", "PDF", "Offline-first"],
    project: "tarifo",
    title: {
      fr: "Tarifo est sur Google Play : un devis fait sur place, sans compte ni réseau",
      en: "Tarifo is on Google Play: an estimate made on site, with no account and no signal",
    },
    description: {
      fr: "Après sa phase de test fermé, Tarifo est disponible pour tous. Pourquoi une application de devis plutôt que de factures, et ce que demande un PDF propre généré sur le téléphone.",
      en: "After its closed testing phase, Tarifo is out for everyone. Why an estimates app rather than an invoicing one, and what a clean PDF generated on the phone takes.",
    },
    keyPoints: {
      fr: [
        "Tarifo est une application Android gratuite de devis et de factures pour artisans et indépendants, disponible sur Google Play.",
        "Elle fonctionne sans compte et sans connexion : le PDF est généré sur le téléphone, en A4 ou US Letter.",
        "Un devis accepté devient une facture en un geste, avec les mêmes lignes et le numéro suivant.",
        "Devis et factures sont illimités en version gratuite ; la version Pro ajoute le logo et la couleur de l'entreprise.",
        "L'application est traduite en 20 langues, dont l'arabe, et gère 53 devises avec leurs propres décimales.",
      ],
      en: [
        "Tarifo is a free Android estimates and invoices app for tradespeople and freelancers, available on Google Play.",
        "It works with no account and no connection: the PDF is generated on the phone, in A4 or US Letter.",
        "An accepted estimate becomes an invoice in one tap, with the same lines and the next number.",
        "Estimates and invoices are unlimited on the free tier; Pro adds the company's logo and colour.",
        "The app ships in 20 languages, Arabic included, and handles 53 currencies with their own decimals.",
      ],
    },
    body: {
      fr: [
        {
          type: "p",
          text: "Tarifo, ma septième application publiée sous le nom Codeur d'Ivoire, est sortie de son test fermé : elle est maintenant disponible pour tous sur [Google Play](https://play.google.com/store/apps/details?id=com.codeurdivoire.tarifo). Elle permet à un artisan ou à un indépendant de faire un devis professionnel sur son téléphone, de l'envoyer en PDF avant de quitter le client, puis de le transformer en facture quand le client dit oui.",
        },
        { type: "h2", id: "pourquoi", text: "Le devis d'abord, la facture ensuite" },
        {
          type: "p",
          text: "Les applications de facturation grand public sont pensées autour de la facture. Elles plafonnent souvent le nombre de documents et augmentent leurs prix. Or le plombier, l'électricien ou le peintre qui chiffre un chantier chez son client a d'abord besoin d'un devis : vite, sur place, et souvent sans réseau, dans une cave ou sur un toit.",
        },
        {
          type: "p",
          text: "Tarifo part donc du devis. Une fois accepté, un seul geste crée la facture avec les mêmes lignes et le numéro suivant. Le reste du parcours suit la vie réelle d'un document : brouillon, envoyé, accepté, refusé, payée, en retard.",
        },
        { type: "h2", id: "regles", text: "Trois règles tenues jusqu'au bout" },
        {
          type: "list",
          items: [
            "Sans compte : on ouvre l'application et on commence. Les documents sont enregistrés sur le téléphone.",
            "Sans connexion : créer, modifier et générer le PDF ne demande jamais le réseau. Seul le partage, par WhatsApp, e-mail ou SMS, en a besoin, et l'impression fonctionne sur place.",
            "Sans plafond : devis et factures illimités dans la version gratuite. La version Pro ajoute le logo et la couleur de l'entreprise, et retire la mention « Créé avec Tarifo ».",
          ],
        },
        { type: "h2", id: "pdf", text: "Un PDF qui inspire confiance" },
        {
          type: "p",
          text: "Le document est ce que le client garde. Il doit donc être aussi soigné qu'un devis fait au bureau : coordonnées de l'entreprise en tête, lignes lisibles, totaux vérifiables. Tarifo génère le PDF sur l'appareil, au format A4 ou US Letter, et ce que l'artisan voit dans l'aperçu est exactement ce que reçoit son client.",
        },
        {
          type: "p",
          text: "Quelques détails ont demandé plus de travail qu'il n'y paraît :",
        },
        {
          type: "list",
          items: [
            "Un tableau qui ne coupe jamais une ligne entre deux pages, quelle que soit la longueur du devis.",
            "Des taxes saisies ligne par ligne, chacune sous son propre libellé, puis regroupées par taux sur le total.",
            "Une remise en pourcentage ou en montant, appliquée avant taxe.",
            "Des montants affichés avec les décimales propres à chaque devise : le franc CFA n'a pas de centimes, l'euro en a deux.",
          ],
        },
        { type: "h2", id: "international", text: "20 langues, 53 devises" },
        {
          type: "p",
          text: "Comme mes autres applications, Tarifo est publiée pour un public international. Elle est traduite en 20 langues, dont l'arabe, qui se lit de droite à gauche : toute la mise en page doit alors s'inverser proprement, et pas seulement le texte. Elle gère 53 devises, du franc CFA au dollar canadien en passant par l'euro, le franc suisse et le dirham.",
        },
        { type: "h2", id: "suite", text: "Pour aller plus loin" },
        {
          type: "p",
          text: "L'étude de cas détaille le problème, ce que j'ai construit et les fonctionnalités : [Tarifo dans mes réalisations](/fr/work/tarifo). Le [site de l'application](https://tarifo.codeurdivoire.com/fr) propose aussi des guides pratiques, comme [comment faire un devis](https://tarifo.codeurdivoire.com/fr/guides/comment-faire-un-devis) ou [relancer une facture impayée](https://tarifo.codeurdivoire.com/fr/guides/relancer-un-devis-ou-une-facture).",
        },
      ],
      en: [
        {
          type: "p",
          text: "Tarifo, my seventh app published under the name Codeur d'Ivoire, is out of closed testing: it is now available to everyone on [Google Play](https://play.google.com/store/apps/details?id=com.codeurdivoire.tarifo). It lets a tradesperson or freelancer build a professional estimate on their phone, send it as a PDF before leaving the customer's place, then turn it into an invoice when the customer says yes.",
        },
        { type: "h2", id: "why", text: "The estimate first, the invoice after" },
        {
          type: "p",
          text: "Mainstream invoicing apps are built around the invoice. They often cap the number of documents and keep raising their prices. Yet the plumber, the electrician or the painter pricing a job at the customer's place needs an estimate first: fast, on site, and often without a signal, in a basement or on a roof.",
        },
        {
          type: "p",
          text: "So Tarifo starts from the estimate. Once it is accepted, a single tap creates the invoice with the same lines and the next number. The rest follows the real life of a document: draft, sent, accepted, declined, paid, overdue.",
        },
        { type: "h2", id: "rules", text: "Three rules, held all the way" },
        {
          type: "list",
          items: [
            "No account: open the app and start. Documents are saved on the phone.",
            "No connection: creating, editing and generating the PDF never wait for the network. Only sharing over WhatsApp, e-mail or SMS needs it, and printing works on site.",
            "No cap: unlimited estimates and invoices on the free tier. Pro adds the company's logo and colour, and removes the \"Made with Tarifo\" line.",
          ],
        },
        { type: "h2", id: "pdf", text: "A PDF that earns trust" },
        {
          type: "p",
          text: "The document is what the customer keeps, so it has to look as good as an estimate made at a desk: company details at the top, readable lines, totals anyone can check. Tarifo generates the PDF on the device, in A4 or US Letter, and what the tradesperson sees in the preview is exactly what the customer receives.",
        },
        {
          type: "p",
          text: "A few details took more work than they seem to:",
        },
        {
          type: "list",
          items: [
            "A table that never splits a line across two pages, however long the estimate.",
            "Taxes entered line by line, each under its own label, then grouped by rate on the total.",
            "A discount as a percentage or an amount, applied before tax.",
            "Amounts shown with each currency's own decimals: the CFA franc has no cents, the euro has two.",
          ],
        },
        { type: "h2", id: "international", text: "20 languages, 53 currencies" },
        {
          type: "p",
          text: "Like my other apps, Tarifo is published for an international audience. It ships in 20 languages, Arabic included, which reads right to left: the whole layout has to mirror cleanly, not just the text. It handles 53 currencies, from the CFA franc to the Canadian dollar, by way of the euro, the Swiss franc and the dirham.",
        },
        { type: "h2", id: "more", text: "Going further" },
        {
          type: "p",
          text: "The case study covers the problem, what I built and the features: [Tarifo in my work](/en/work/tarifo). The [app's website](https://tarifo.codeurdivoire.com/) also has practical guides, such as [how to write an estimate](https://tarifo.codeurdivoire.com/guides/how-to-write-an-estimate) or [following up on unpaid invoices](https://tarifo.codeurdivoire.com/guides/follow-up-on-estimates-and-unpaid-invoices).",
        },
      ],
    },
    faq: {
      fr: [
        {
          question: "Tarifo est-il gratuit ?",
          answer: "Oui. Les devis et les factures sont illimités dans la version gratuite. La version Pro, en option, ajoute le logo et la couleur de l'entreprise et retire la mention « Créé avec Tarifo » des PDF.",
        },
        {
          question: "Faut-il une connexion internet pour utiliser Tarifo ?",
          answer: "Non. Créer, modifier et générer le PDF fonctionne hors ligne. Seul l'envoi par WhatsApp, e-mail ou SMS demande du réseau.",
        },
        {
          question: "Faut-il créer un compte ?",
          answer: "Non. On ouvre l'application et on commence : les documents sont enregistrés sur le téléphone.",
        },
        {
          question: "À qui s'adresse Tarifo ?",
          answer: "Aux artisans et indépendants qui chiffrent un travail avant de le faire : plombiers, électriciens, peintres, entreprises du bâtiment, de nettoyage, paysagistes, mécaniciens, photographes et freelances.",
        },
        {
          question: "Sur quelles plateformes Tarifo est-il disponible ?",
          answer: "Sur Android, via Google Play.",
        },
      ],
      en: [
        {
          question: "Is Tarifo free?",
          answer: "Yes. Estimates and invoices are unlimited on the free tier. The optional Pro tier adds the company's logo and colour and removes the \"Made with Tarifo\" line from the PDFs.",
        },
        {
          question: "Does Tarifo need an internet connection?",
          answer: "No. Creating, editing and generating the PDF all work offline. Only sending it over WhatsApp, e-mail or SMS needs a network.",
        },
        {
          question: "Do I need to create an account?",
          answer: "No. Open the app and start: documents are saved on the phone.",
        },
        {
          question: "Who is Tarifo for?",
          answer: "Tradespeople and freelancers who price a job before doing it: plumbers, electricians, painters, contractors, cleaning companies, landscapers, mechanics, photographers and freelancers.",
        },
        {
          question: "Which platforms is Tarifo available on?",
          answer: "Android, through Google Play.",
        },
      ],
    },
  },
  {
    id: "offline-first",
    published: "2026-12-18",
    tags: ["Offline-first", "React Native", "Architecture"],
    title: {
      fr: "Le hors-ligne, une contrainte d'ingénierie plutôt qu'une option",
      en: "Offline-first as an engineering constraint, not an option",
    },
    description: {
      fr: "Mes sept applications suivent la même règle : le téléphone fait le travail. Pourquoi ce choix, et comment il se traduit concrètement, de l'IA embarquée aux PDF générés sur l'appareil.",
      en: "My seven apps follow the same rule: the phone does the work. Why I made that choice, and what it looks like in practice, from on-device AI to PDFs generated on the phone.",
    },
    keyPoints: {
      fr: [
        "Les sept applications Codeur d'Ivoire traitent l'IA, l'audio, les calculs et les documents sur le téléphone, sans compte ni serveur.",
        "Le hors-ligne y est une contrainte posée dès la conception, pas un mode dégradé ajouté en fin de projet.",
        "Son coût : du code natif (C++, Kotlin), un stockage local durable et une synchronisation qui tolère l'absence de réseau.",
        "Son bénéfice : une application qui répond partout, tout de suite, sans données utilisateur à protéger côté serveur.",
      ],
      en: [
        "The seven Codeur d'Ivoire apps process AI, audio, calculations and documents on the phone, with no account and no server.",
        "Offline is a constraint set at design time there, not a degraded mode bolted on at the end of a project.",
        "Its cost: native code (C++, Kotlin), durable local storage and sync that tolerates a missing network.",
        "Its payoff: an app that answers anywhere, instantly, with no user data to protect on a server.",
      ],
    },
    body: {
      fr: [
        {
          type: "p",
          text: "Toutes les applications que je publie sous le nom Codeur d'Ivoire suivent une même règle : le téléphone fait le travail. L'IA, l'audio, les calculs et les documents sont traités sur l'appareil. Rien n'attend une connexion, aucune donnée ne part sur un serveur, et aucune application ne demande de compte.",
        },
        { type: "h2", id: "pourquoi", text: "Pourquoi en faire une règle" },
        {
          type: "p",
          text: "Ce n'est pas une préférence esthétique. Une application qui exige une connexion, un compte ou un serveur pour fonctionner est une application qu'on désinstalle, où que l'on soit : réseau instable, forfait épuisé, mode avion, ou simplement l'envie de ne pas créer un énième compte. Le hors-ligne n'est donc pas un mode dégradé à prévoir en fin de projet, c'est une contrainte posée dès la première ligne, au même titre que la sécurité dans une application bancaire.",
        },
        { type: "h2", id: "concretement", text: "Ce que ça donne, application par application" },
        {
          type: "list",
          items: [
            "[BG Remover](/fr/work/background-eraser) : le détourage par IA s'exécute sur le téléphone. Aucune photo n'est envoyée, et l'application fonctionne hors ligne après une installation unique.",
            "[Noise Remover](/fr/work/noise-remover) : le débruitage de la voix passe par un module natif écrit en C++.",
            "[Currency Converter Offline](/fr/work/currency-converter-offline) : 148 devises gardées en local, resynchronisées quand le réseau revient.",
            "[Deep Focus](/fr/work/deep-focus) : le blocage des distractions s'appuie sur des modules Android écrits en Kotlin.",
            "[Tarifo](/fr/work/tarifo) : devis et factures en PDF générés sur l'appareil, sans compte.",
          ],
        },
        { type: "h2", id: "cout", text: "Ce que ça coûte" },
        {
          type: "p",
          text: "Cette règle a un prix, et il vaut mieux le connaître d'avance. Un serveur absorbe la complexité ; sans lui, elle revient dans l'application :",
        },
        {
          type: "list",
          items: [
            "Du code natif quand JavaScript ne suffit plus : C++ pour l'audio, Kotlin pour ce qu'Android ne laisse pas faire autrement.",
            "Un stockage local qui fait foi et doit tenir dans la durée, et non un simple cache jetable.",
            "Une synchronisation qui tolère l'absence : le réseau ne fait que rafraîchir les données locales quand il est là.",
            "Des modèles et des ressources à embarquer ou à télécharger une fois, avec un œil sur la taille de l'application.",
          ],
        },
        { type: "h2", id: "retour", text: "Ce que ça rapporte" },
        {
          type: "p",
          text: "En échange, l'application répond tout de suite, partout, et elle n'a rien à protéger côté serveur puisqu'aucune donnée n'y part. Pas de compte à créer, pas de mot de passe à oublier, pas de facture d'hébergement qui grossit avec le nombre d'utilisateurs. Pour des applications publiées dans 20 langues et utilisées dans des pays où le réseau est très inégal, c'est ce qui fait la différence entre une application qu'on garde et une application qu'on désinstalle.",
        },
      ],
      en: [
        {
          type: "p",
          text: "Every app I publish under the name Codeur d'Ivoire follows the same rule: the phone does the work. AI, audio, calculations and documents are processed on the device. Nothing waits for a connection, no data goes to a server, and no app asks for an account.",
        },
        { type: "h2", id: "why", text: "Why make it a rule" },
        {
          type: "p",
          text: "It is not a matter of taste. An app that needs a connection, an account or a server to work is an app that gets uninstalled, wherever its user lives: a patchy network, a used-up data plan, airplane mode, or simply not wanting yet another account. So offline is not a degraded mode to bolt on at the end of a project. It is a constraint set from the first line, the same way security is in a banking application.",
        },
        { type: "h2", id: "in-practice", text: "What it looks like, app by app" },
        {
          type: "list",
          items: [
            "[BG Remover](/en/work/background-eraser): the AI cutout runs on the phone. No photo is uploaded, and after a one-time setup the app works offline.",
            "[Noise Remover](/en/work/noise-remover): voice cleanup goes through a native module written in C++.",
            "[Currency Converter Offline](/en/work/currency-converter-offline): 148 currencies kept in local storage, resynced when the signal returns.",
            "[Deep Focus](/en/work/deep-focus): distraction blocking relies on Android modules written in Kotlin.",
            "[Tarifo](/en/work/tarifo): estimates and invoices as PDFs generated on the device, with no account.",
          ],
        },
        { type: "h2", id: "cost", text: "What it costs" },
        {
          type: "p",
          text: "The rule has a price, and it is better to know it upfront. A server soaks up complexity; without one, that complexity moves into the app:",
        },
        {
          type: "list",
          items: [
            "Native code where JavaScript is not enough: C++ for audio, Kotlin for what Android allows no other way.",
            "Local storage that is the record and has to last, not a throwaway cache.",
            "Sync that tolerates absence: the network only refreshes local data when it is there.",
            "Models and resources to bundle or download once, with an eye on the app's size.",
          ],
        },
        { type: "h2", id: "payoff", text: "What it pays back" },
        {
          type: "p",
          text: "In return, the app answers instantly, anywhere, and has nothing to protect on a server since no data ever goes there. No account to create, no password to forget, no hosting bill that grows with the user count. For apps published in 20 languages and used in countries where the network is very uneven, that is the difference between an app people keep and one they uninstall.",
        },
      ],
    },
    faq: {
      fr: [
        {
          question: "Qu'est-ce qu'une application offline-first ?",
          answer: "Une application conçue pour fonctionner d'abord sans réseau : les données et les traitements vivent sur l'appareil, et la connexion, quand elle existe, sert seulement à rafraîchir des données ou à partager.",
        },
        {
          question: "Une application hors ligne peut-elle utiliser l'IA ?",
          answer: "Oui. Dans BG Remover, le détourage par IA s'exécute sur le téléphone : aucune photo n'est envoyée, et l'application fonctionne hors ligne après une installation unique.",
        },
        {
          question: "Quel est le principal coût du hors-ligne ?",
          answer: "La complexité qu'un serveur absorberait revient dans l'application : code natif quand JavaScript ne suffit pas, stockage local durable et synchronisation qui tolère l'absence de réseau.",
        },
      ],
      en: [
        {
          question: "What is an offline-first app?",
          answer: "An app designed to work without a network first: data and processing live on the device, and a connection, when there is one, only refreshes data or shares it.",
        },
        {
          question: "Can an offline app use AI?",
          answer: "Yes. In BG Remover, the AI cutout runs on the phone: no photo is uploaded, and after a one-time setup the app works offline.",
        },
        {
          question: "What is the main cost of going offline-first?",
          answer: "The complexity a server would absorb moves into the app: native code where JavaScript is not enough, durable local storage and sync that tolerates a missing network.",
        },
      ],
    },
  },
  {
    // A test page for every block, kept as a draft on purpose: `next dev`
    // shows it, `next build` leaves it out. Never publish it.
    id: "blocks-preview",
    draft: true,
    published: "2026-12-20",
    tags: ["Blog", "Test"],
    project: "tarifo",
    series: { id: "blocks-preview", part: 2, total: 3 },
    cover: {
      src: "/blog/blocks-preview/cover.jpg",
      width: 1200,
      height: 630,
      alt: {
        fr: "Trois écrans de téléphone inclinés sur un fond sombre quadrillé, à côté du texte « 10 apps, 1 an ».",
        en: "Three tilted phone screens on a dark grid backdrop, next to the words \"10 apps, 1 an\".",
      },
    },
    title: {
      fr: "Aperçu de tous les blocs du blog, pour vérifier leur rendu",
      en: "A preview of every blog block, to check how they render",
    },
    description: {
      fr: "Un brouillon de test qui utilise chaque type de bloc, chaque marque de texte, une couverture et une série. Il n'est jamais publié.",
      en: "A test draft that uses every kind of block, every inline mark, a cover and a series. It is never published.",
    },
    keyPoints: {
      fr: [
        "Ce brouillon n'apparaît qu'avec next dev : la build de production l'exclut partout.",
        "Il montre chaque bloc dans les deux thèmes, sur mobile comme sur ordinateur.",
      ],
      en: [
        "This draft only shows up under next dev: the production build leaves it out everywhere.",
        "It shows every block in both themes, on mobile and on desktop.",
      ],
    },
    body: {
      fr: [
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
          items: ["Publier l'application.", "Mesurer les installations.", "Corriger, puis recommencer."],
        },
        { type: "quote", text: "Une application qu'on garde est une application qui *répond* partout." },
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
        { type: "code", language: "bash", code: "pnpm add shiki\npnpm build" },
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
        {
          type: "p",
          text: "Fin de l'aperçu. La FAQ et la navigation de série suivent.",
        },
      ],
      en: [
        {
          type: "p",
          text: "This paragraph uses every mark: **bold**, *italic*, `code`, an [internal link](/en/work/tarifo), an [external link](https://nextjs.org) and nested marks: **a bold passage with an *italic* word**, or *an italic sentence with a [link](/en/blog)*. A lone asterisk, as in 5 * 3, stays text.",
        },
        { type: "h2", id: "text", text: "Text, lists and a quote" },
        { type: "h3", text: "A bulleted list" },
        {
          type: "list",
          items: [
            "An item with **bold**.",
            "An item with a [link](/en/work).",
            "An item with `code`.",
          ],
        },
        { type: "h3", text: "A numbered list" },
        {
          type: "list",
          ordered: true,
          items: ["Ship the app.", "Measure installs.", "Fix, then start again."],
        },
        { type: "quote", text: "An app people keep is an app that *answers* anywhere." },
        {
          type: "stats",
          items: [
            { value: "801", label: "installs" },
            { value: "7", label: "published apps" },
            { value: "20", label: "languages" },
          ],
        },
        { type: "h2", id: "images", text: "Images and a gallery" },
        {
          type: "image",
          src: "/blog/blocks-preview/installs.webp",
          alt: "The number 801 in large type, under the word \"installations\", next to a phone screen.",
          width: 1200,
          height: 800,
          caption: "An image in the text column, with a caption that takes **bold** and [links](/en/work).",
        },
        {
          type: "image",
          src: "/blog/blocks-preview/workspace.webp",
          alt: "Five phone screens fanned out on a dark grid backdrop.",
          width: 1600,
          height: 800,
          caption: "A wide image, reaching past the column on large screens.",
          wide: true,
        },
        {
          type: "gallery",
          images: [
            {
              src: "/blog/blocks-preview/screen-1.webp",
              alt: "Tarifo, the list of estimates.",
              width: 720,
              height: 1280,
            },
            {
              src: "/blog/blocks-preview/screen-2.webp",
              alt: "Tarifo, editing an estimate.",
              width: 720,
              height: 1280,
            },
            {
              src: "/blog/blocks-preview/screen-3.webp",
              alt: "Tarifo, the PDF preview.",
              width: 720,
              height: 1280,
            },
          ],
          caption: "Three portrait screenshots: side by side on desktop, a horizontal strip on mobile.",
        },
        { type: "h2", id: "code", text: "Code and a table" },
        {
          type: "code",
          language: "ts",
          filename: "lib/rates.ts",
          highlight: [3, 4, 11],
          code: `// Rates stay on the phone: the network only refreshes them.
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
        { type: "code", language: "bash", code: "pnpm add shiki\npnpm build" },
        {
          type: "table",
          caption: "A table with marks in its cells; it scrolls sideways on mobile.",
          head: ["App", "What runs on the phone", "Native language"],
          rows: [
            ["[BG Remover](/en/work/background-eraser)", "The AI cutout", "None"],
            ["[Noise Remover](/en/work/noise-remover)", "Voice cleanup", "**C++**"],
            ["[Deep Focus](/en/work/deep-focus)", "Distraction blocking", "*Kotlin*"],
          ],
        },
        { type: "h2", id: "callouts", text: "Callouts, an app and a video" },
        {
          type: "callout",
          variant: "tip",
          title: "A tip",
          text: "A callout's text takes marks: **bold**, *italic*, `code` and [links](/en/blog).",
        },
        {
          type: "callout",
          variant: "warning",
          title: "A warning",
          text: "This draft must never be published.",
        },
        {
          type: "callout",
          variant: "mistake",
          title: "A mistake to avoid",
          text: "Shipping without testing the app offline.",
        },
        {
          type: "callout",
          variant: "lesson",
          title: "A lesson learned",
          text: "The phone does the work; the network only refreshes.",
        },
        { type: "appCard", project: "tarifo" },
        { type: "divider" },
        { type: "youtube", id: "aqz-KE-bpKQ", title: "Big Buck Bunny (Blender Foundation)" },
        {
          type: "p",
          text: "End of the preview. The FAQ and the series navigation follow.",
        },
      ],
    },
    faq: {
      fr: [{ question: "Ce brouillon sera-t-il publié ?", answer: "Non : il sert seulement à vérifier le rendu des blocs." }],
      en: [{ question: "Will this draft be published?", answer: "No: it only exists to check how the blocks render." }],
    },
  },
];

/** Drafts exist under `next dev` only; `next build` runs in production and leaves them out. */
const showDrafts = process.env.NODE_ENV === "development";

/** Newest first; on the same day, the one listed first in `sources` comes first. */
export const sortedPosts: Post[] = sources
  .filter((source) => showDrafts || !source.draft)
  .map((source, index) => ({ post: { ...source, slug: postSlugs[source.id] }, index }))
  .sort((a, b) => b.post.published.localeCompare(a.post.published) || a.index - b.index)
  .map(({ post }) => post);

export function getPost(locale: Locale, slug: string): Post | undefined {
  return sortedPosts.find((p) => p.slug[locale] === slug);
}

/** The next older post, wrapping round to the newest; none when there is only one. */
export function nextPost(post: Post): Post | undefined {
  if (sortedPosts.length < 2) return undefined;
  const index = sortedPosts.findIndex((p) => p.id === post.id);
  return sortedPosts[(index + 1) % sortedPosts.length];
}

/** The post's path under each locale, for hreflang alternates and the sitemap. */
export function postPaths(post: Post): Localized<string> {
  return Object.fromEntries(
    Object.entries(post.slug).map(([locale, slug]) => [locale, `/blog/${slug}`]),
  ) as Localized<string>;
}

export function postsAboutProject(projectSlug: string): Post[] {
  return sortedPosts.filter((p) => p.project === projectSlug);
}

export type SeriesNav = {
  id: SeriesId;
  title: Localized<string>;
  part: number;
  total: number;
  /** The parts published so far (drafts too under `next dev`), in order. */
  parts: Post[];
  previous?: Post;
  next?: Post;
};

/** Where a post sits in its series, from the parts that are published. */
export function seriesNav(post: Post): SeriesNav | undefined {
  if (!post.series) return undefined;
  const { id, part, total } = post.series;
  const parts = sortedPosts
    .filter((p) => p.series?.id === id)
    .sort((a, b) => a.series!.part - b.series!.part);

  return {
    id,
    title: series[id].title,
    part,
    total,
    parts,
    previous: parts.findLast((p) => p.series!.part < part),
    next: parts.find((p) => p.series!.part > part),
  };
}

/** The `h2` of a body, for the table of contents. */
export function outline(blocks: PostBlock[]): Array<{ id: string; text: string }> {
  return blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
}

/**
 * Code first, so nothing inside backticks is read as a mark; then links, bold
 * (`**`) and italic (`*`), which step over whole code spans so a `*` inside
 * one does not end them. An asterisk only opens or closes a mark against a
 * word, so `5 * 3` stays text. Bold may hold a whole italic span and italic a
 * whole bold one (`**bold with *italic***`); there is no escape for a literal
 * asterisk set against a word.
 */
const MARKS =
  /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*(?=\S)((?:`[^`]+`|[^*`]|\*(?=[^\s*])(?:`[^`]+`|[^*`])+?(?<=\S)\*)+?)(?<=\S)\*\*|\*(?=[^\s*])((?:`[^`]+`|[^*`]|\*\*(?=\S)(?:`[^`]+`|[^*`])+?(?<=\S)\*\*)+?)(?<=\S)\*(?!\*)/g;

export type InlinePart =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string }
  | { kind: "strong"; children: InlinePart[] }
  | { kind: "em"; children: InlinePart[] }
  | { kind: "link"; href: string; children: InlinePart[] };

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;

  for (const match of text.matchAll(MARKS)) {
    const start = match.index ?? 0;
    if (start > last) parts.push({ kind: "text", value: text.slice(last, start) });
    const [, code, label, href, strong, em] = match;
    if (code !== undefined) parts.push({ kind: "code", value: code });
    else if (label !== undefined) parts.push({ kind: "link", href, children: parseInline(label) });
    else if (strong !== undefined) parts.push({ kind: "strong", children: parseInline(strong) });
    else parts.push({ kind: "em", children: parseInline(em) });
    last = start + match[0].length;
  }

  if (last < text.length) parts.push({ kind: "text", value: text.slice(last) });
  return parts;
}

/** Inline text with its marks removed. */
export function stripInline(text: string): string {
  const flatten = (parts: InlinePart[]): string =>
    parts.map((part) => ("value" in part ? part.value : flatten(part.children))).join("");
  return flatten(parseInline(text));
}

/** The words a reader reads in a block: captions and labels count, alt text does not. */
function blockText(block: PostBlock): string[] {
  switch (block.type) {
    case "p":
    case "h2":
    case "h3":
    case "quote":
      return [block.text];
    case "list":
      return block.items;
    case "code":
      return [block.code];
    case "image":
    case "gallery":
      return block.caption ? [block.caption] : [];
    case "callout":
      return [block.title, block.text];
    case "table":
      return [...(block.caption ? [block.caption] : []), ...block.head, ...block.rows.flat()];
    case "stats":
      return block.items.flatMap((item) => [item.value, item.label]);
    case "youtube":
      return [block.title];
    case "appCard":
    case "divider":
      return [];
  }
}

export function wordCount(blocks: PostBlock[]): number {
  return blocks
    .flatMap(blockText)
    .map(stripInline)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** About 200 words a minute, never less than one. */
export function readingMinutes(blocks: PostBlock[]): number {
  return Math.max(1, Math.round(wordCount(blocks) / 200));
}

/** Ids the post page gives its own sections; an `h2` must not take one. */
const reservedIds = new Set([
  "main",
  "post-title",
  "post-key-points",
  "post-contents",
  "post-series",
  "faq",
  "post-project",
  "post-author",
]);

/**
 * Checks what the types cannot, when the module loads: during `next build`,
 * a mistake fails the build with a message rather than shipping a broken
 * image, a dead app card or a series that skips a part.
 */
function validate(posts: PostSource[]): void {
  const errors: string[] = [];
  const parts = new Map<string, Map<number, PostId>>();

  for (const post of posts) {
    const at = (where: string) => `${post.id}${where ? ` (${where})` : ""}`;
    const checkImage = (src: string, where: string) => {
      if (!src.startsWith(`/blog/${post.id}/`)) {
        errors.push(`${at(where)}: ${src} is not in public/blog/${post.id}/`);
      } else if (!existsSync(join(process.cwd(), "public", src))) {
        errors.push(`${at(where)}: public${src} does not exist`);
      }
    };

    if (!post.draft && post.id in draftSlugs) {
      errors.push(`${at("")}: published, so its slugs move from draftSlugs to publishedSlugs in blog-slugs.ts`);
    }
    if (post.project && !getProject(post.project)) {
      errors.push(`${at("")}: no project "${post.project}" in projects.ts`);
    }
    if (post.cover) checkImage(post.cover.src, "cover");

    if (post.series) {
      const { id, part, total } = post.series;
      if (!Number.isInteger(part) || part < 1 || part > total) {
        errors.push(`${at("series")}: part ${part} is outside 1 to ${total}`);
      }
      const seen = parts.get(id) ?? new Map<number, PostId>();
      if (seen.has(part)) errors.push(`${at("series")}: part ${part} of ${id} is also ${seen.get(part)}`);
      seen.set(part, post.id);
      parts.set(id, seen);
      const other = posts.find((p) => p.series?.id === id && p.series.total !== total);
      if (other) errors.push(`${at("series")}: total ${total} differs from ${other.id}'s`);
    }

    for (const [locale, blocks] of Object.entries(post.body)) {
      const ids = new Set<string>();
      blocks.forEach((block, index) => {
        const where = `${locale} block ${index + 1}, ${block.type}`;
        switch (block.type) {
          case "h2":
            if (ids.has(block.id) || reservedIds.has(block.id)) {
              errors.push(`${at(where)}: the id "${block.id}" is already taken`);
            }
            ids.add(block.id);
            break;
          case "image":
            checkImage(block.src, where);
            break;
          case "gallery":
            block.images.forEach((image) => checkImage(image.src, where));
            break;
          case "youtube":
            if (block.poster) checkImage(block.poster.src, where);
            if (!/^[\w-]{11}$/.test(block.id)) errors.push(`${at(where)}: "${block.id}" is not a video id`);
            break;
          case "appCard":
            if (!getProject(block.project)) errors.push(`${at(where)}: no project "${block.project}"`);
            break;
          case "table":
            block.rows.forEach((row, r) => {
              if (row.length !== block.head.length) {
                errors.push(`${at(where)}: row ${r + 1} has ${row.length} cells for ${block.head.length} columns`);
              }
            });
            break;
          case "code": {
            const lines = block.code.split("\n").length;
            const outside = block.highlight?.filter((line) => line < 1 || line > lines) ?? [];
            if (outside.length) errors.push(`${at(where)}: no line ${outside.join(", ")} in ${lines} lines`);
            break;
          }
        }
      });
    }
  }

  if (errors.length) throw new Error(`Invalid blog content:\n- ${errors.join("\n- ")}`);
}

validate(sources);
