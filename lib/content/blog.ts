import type { Locale, Localized } from "@/lib/i18n/config";
import { postSlugs, type PostId } from "./blog-slugs";

/**
 * Inline text inside a block understands two marks, nothing more:
 * `code` in backticks and [a label](/fr/work/tarifo) links. A link that starts
 * with `/` stays on the site; any other opens the external page.
 */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; language: string; code: string };

export type FaqItem = { question: string; answer: string };

type PostSource = {
  /** Key into `postSlugs`, which holds the URL slug for each language. */
  id: PostId;
  /** ISO dates, `YYYY-MM-DD`. */
  published: string;
  updated?: string;
  tags: string[];
  /** Slug of the project in `projects.ts` the post is about, if any. */
  project?: string;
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
];

/** Newest first; on the same day, the one listed first in `sources` comes first. */
export const sortedPosts: Post[] = sources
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

/** The `h2` of a body, for the table of contents. */
export function outline(blocks: PostBlock[]): Array<{ id: string; text: string }> {
  return blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
}

const MARKS = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export type InlinePart =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string }
  | { kind: "link"; value: string; href: string };

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;

  for (const match of text.matchAll(MARKS)) {
    const start = match.index ?? 0;
    if (start > last) parts.push({ kind: "text", value: text.slice(last, start) });
    if (match[1] !== undefined) parts.push({ kind: "code", value: match[1] });
    else parts.push({ kind: "link", value: match[2], href: match[3] });
    last = start + match[0].length;
  }

  if (last < text.length) parts.push({ kind: "text", value: text.slice(last) });
  return parts;
}

function plainText(block: PostBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "code":
      return block.code;
    default:
      return block.text;
  }
}

export function wordCount(blocks: PostBlock[]): number {
  return blocks
    .map((block) => parseInline(plainText(block)).map((part) => part.value).join(""))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** About 200 words a minute, never less than one. */
export function readingMinutes(blocks: PostBlock[]): number {
  return Math.max(1, Math.round(wordCount(blocks) / 200));
}
