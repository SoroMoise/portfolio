import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Le hors-ligne, une contrainte d'ingénierie plutôt qu'une option",
  description: "Mes sept applications suivent la même règle : le téléphone fait le travail. Pourquoi ce choix, et comment il se traduit concrètement, de l'IA embarquée aux PDF générés sur l'appareil.",
  keyPoints: [
    "Les sept applications Codeur d'Ivoire traitent l'IA, l'audio, les calculs et les documents sur le téléphone, sans compte ni serveur.",
    "Le hors-ligne y est une contrainte posée dès la conception, pas un mode dégradé ajouté en fin de projet.",
    "Son coût : du code natif (C++, Kotlin), un stockage local durable et une synchronisation qui tolère l'absence de réseau.",
    "Son bénéfice : une application qui répond partout, tout de suite, sans données utilisateur à protéger côté serveur.",
  ],
  body: [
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
  faq: [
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
};

export default content;
