import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Virement Google Play refusé et « compte clôturé » : il manquait la banque intermédiaire",
  description: "« Votre compte de paiement est suspendu », « Le compte est clôturé » : pourquoi Google Play refusait mes virements, et comment j'ai débloqué mon argent.",
  keyPoints: [
    "La Play Console peut afficher « Le compte est clôturé » alors que le compte bancaire est bien ouvert.",
    "Dans mon cas, les virements de Google Play étaient refusés parce que je n'avais pas renseigné de banque intermédiaire.",
    "Pour débloquer les paiements, j'ai demandé à ma banque sa banque correspondante pour les dollars, puis j'ai ajouté de nouveau mon compte bancaire avec ces informations.",
    "Une fois le compte ajouté de nouveau, mon virement a été validé en moins de 24 heures. S'il reste « en attente » plus de 3 jours, appelez votre banque.",
    "Le code SWIFT de la banque intermédiaire s'ajoute à celui de votre banque. Il ne le remplace pas.",
    "À la BDU-CI, en Côte d'Ivoire, la banque correspondante indiquée aux particuliers pour les dollars est BMCE Bank International, à Madrid.",
  ],
  body: [
    {
      type: "p",
      text: "Google a essayé deux fois de me verser l'argent de mes apps. Les deux virements ont été refusés. Quand j'ai ouvert mon profil de paiement dans la Play Console, voilà ce qui m'attendait en haut de la page :",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/compte-suspendu.webp",
      width: 1268,
      height: 174,
      alt: "Alerte rouge de la Play Console : « Vous ne pouvez actuellement pas recevoir de paiement, car votre compte de paiement est suspendu. »",
      caption: "L'alerte affichée en haut du profil de paiement.",
    },
    {
      type: "p",
      text: "Si vous avez le même message, respirez : votre argent n'est pas perdu. Le mien est revenu dans mon solde Google Play après chaque refus, et il est maintenant sur mon compte en banque. Il manquait une information dans le formulaire, dans une section que Google garde repliée.",
    },
    { type: "h2", id: "erreur", text: "« Le compte est clôturé », alors qu'il est ouvert" },
    {
      type: "p",
      text: "Un peu plus bas sur la même page, sous mon compte bancaire, il y avait une deuxième erreur, en rouge :",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/compte-cloture.webp",
      width: 966,
      height: 462,
      alt: "Encadré « Mode de paiement » de la Play Console : sous le compte bancaire, dont le numéro est masqué, le message « Le compte est clôturé. » en rouge.",
      caption: "Le message affiché sous mon compte bancaire. J'ai masqué le numéro.",
    },
    {
      type: "p",
      text: "Sauf que mon compte n'était pas clôturé : l'application de ma banque l'affichait normalement.",
    },
    {
      type: "p",
      text: "Après le premier refus, Google a retenté le virement vers mon deuxième compte, dans la même banque. Refusé aussi. Deux comptes ouverts, deux refus : le problème ne venait donc pas du compte. Et Google ne donnait aucune autre explication.",
    },
    { type: "h2", id: "cause", text: "La cause : pas de banque intermédiaire" },
    {
      type: "p",
      text: "Je suis allé à mon agence, à la BDU-CI. La réponse a été courte : pour un virement international, il faut une **banque intermédiaire**. On m'a remis une feuille avec la liste des banques correspondantes à l'étranger.",
    },
    {
      type: "p",
      text: "Google m'envoie des dollars, et ma banque est à Abidjan. Entre les deux, une troisième banque reçoit l'argent, puis le transmet à la mienne. On l'appelle banque intermédiaire ou banque correspondante, c'est la même chose. Je ne l'avais indiquée nulle part.",
    },
    {
      type: "p",
      text: "Google en parle, mais ailleurs : [l'aide d'AdSense sur les virements](https://support.google.com/adsense/answer/6025222?hl=fr) cite l'absence de banque intermédiaire parmi les causes fréquentes de rejet. Dommage que la Play Console ne le dise pas au moment où ça bloque.",
    },
    { type: "h2", id: "solution", text: "Comment j'ai débloqué mes paiements Google Play" },
    { type: "h3", text: "1. Demander les bonnes informations à sa banque" },
    {
      type: "p",
      text: "Sur la feuille de ma banque, la banque correspondante change selon la devise, et selon que l'on est un particulier ou une entreprise. Voici ce que je vous conseille de demander, de préférence par écrit :",
    },
    {
      type: "list",
      items: [
        "le nom et le code SWIFT de la banque correspondante **pour recevoir des dollars (USD)**, en précisant si votre compte est personnel ou professionnel ;",
        "le code SWIFT de votre propre banque ;",
        "votre RIB, pour recopier le numéro de compte sans rien deviner.",
      ],
    },
    {
      type: "p",
      text: "À la BDU-CI, pour un particulier qui reçoit des dollars, c'est **BMCE Bank International**, à Madrid, code SWIFT `BMCEESMM`. Ma feuille date de 2021 : si vous êtes dans la même banque, faites confirmer que c'est toujours le cas.",
    },
    { type: "h3", text: "2. Ajouter de nouveau le compte bancaire" },
    {
      type: "p",
      text: "Dans la Play Console, ouvrez **Gérer le compte**, puis **Profil de paiement**. Dans l'encadré « Mode de paiement », cliquez sur **Gérer les modes de paiement**, puis ajoutez un mode de paiement.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/profil-de-paiement.webp",
      width: 1370,
      height: 726,
      alt: "Page « Profil de paiement » de la Play Console, avec l'alerte de compte suspendu en haut et le lien « Gérer les modes de paiement » entouré en vert, sous le message « Le compte est clôturé. ».",
      caption: "Le profil de paiement, avec les deux erreurs. Le lien à suivre est entouré en vert, les montants et numéros sont masqués.",
      wide: true,
    },
    { type: "h3", text: "3. Déplier la section « Banque intermédiaire »" },
    {
      type: "p",
      text: "Voici le formulaire de Google. À l'ouverture, la section **Banque intermédiaire** est repliée, et ses champs sont marqués « facultatif ». On peut donc tout enregistrer sans l'avoir ouverte. C'est pourtant là que se trouvait la solution. Cliquez sur la petite flèche pour la déplier :",
    },
    {
      type: "gallery",
      images: [
        {
          src: "/blog/payout-rejected/formulaire-section-repliee.webp",
          width: 620,
          height: 1448,
          alt: "Formulaire « Ajouter des détails de virement électronique » de Google : la section « Banque intermédiaire » est repliée, entourée en vert, avec une flèche qui pointe vers le bouton pour la déplier.",
        },
        {
          src: "/blog/payout-rejected/formulaire-banque-intermediaire.webp",
          width: 620,
          height: 1448,
          alt: "Le même formulaire avec la section dépliée. Six repères numérotés : 1 nom associé au compte, 2 nom de la banque, 3 code Swift, 4 numéro de compte, 5 nom de la banque intermédiaire, 6 code BIC/SWIFT de la banque intermédiaire.",
        },
      ],
      caption: "À gauche, la section repliée, telle que Google l'affiche. À droite, une fois ouverte. Les numéros renvoient au tableau ci-dessous.",
    },
    {
      type: "p",
      text: "J'ai rempli les informations de ma banque comme la première fois, puis celles de la banque intermédiaire :",
    },
    {
      type: "table",
      head: ["Champ du formulaire", "Ce qu'il faut mettre"],
      rows: [
        ["1. Nom associé au compte bancaire", "Votre nom, écrit exactement comme sur votre RIB"],
        ["2. Nom de la banque", "**Votre** banque (pour moi, la BDU-CI)"],
        ["3. Code Swift d'identification de la banque", "Le code SWIFT de **votre** banque"],
        ["4. Numéro de compte", "Celui de votre RIB, à saisir deux fois"],
        ["5. Nom de la banque intermédiaire", "La banque correspondante (pour moi, BMCE Bank International)"],
        ["6. Code BIC/SWIFT de la banque intermédiaire", "Celui de la banque correspondante (pour moi, `BMCEESMM`)"],
      ],
      caption: "Les champs à remplir pour un compte en Côte d'Ivoire. Ils peuvent changer selon votre pays.",
    },
    {
      type: "p",
      text: "Avant d'enregistrer, vérifiez que la case **Définir comme mode de paiement principal** est cochée. Sinon, Google pourrait continuer à utiliser l'ancien compte.",
    },
    {
      type: "callout",
      variant: "mistake",
      title: "L'erreur que j'ai failli faire",
      text: "Je pensais mettre le SWIFT de la banque intermédiaire à la place de celui de ma banque. Il faut les deux, chacun dans son champ.",
    },
    { type: "h2", id: "resultat", text: "Le virement est passé en moins de 24 heures" },
    {
      type: "p",
      text: "Ensuite, une nouvelle ligne est apparue dans mes transactions : « Paiement automatique en attente ». C'est ce qu'on voit quand Google a lancé le virement et qu'il n'est pas encore passé.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/virement-en-attente.webp",
      width: 1040,
      height: 194,
      alt: "Ligne du relevé de la Play Console : « Paiement automatique en attente : Virement électronique vers le compte bancaire », avec le numéro, le montant et la référence masqués.",
      caption: "Le virement relancé par Google, visible dans « Afficher les transactions ».",
    },
    {
      type: "p",
      text: "Il n'est pas resté longtemps dans cet état. Moins de 24 heures plus tard, la mention « en attente » avait disparu : la ligne indiquait « Paiement automatique », et le montant était déduit de mon solde Google Play.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/virement-effectue.webp",
      width: 1065,
      height: 106,
      alt: "Ligne du relevé de la Play Console, datée du 23 déc. 2026 : « Paiement automatique : Virement électronique vers le compte bancaire », avec le numéro et la référence masqués.",
      caption: "Le même virement, validé. J'ai masqué le numéro et la référence.",
    },
    {
      type: "p",
      text: "Cette fois, l'argent est bien arrivé sur mon compte.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Google demande une banque intermédiaire aux États-Unis",
      text: "C'est écrit dans le formulaire, et l'aide d'AdSense dit la même chose. Celle que ma banque m'a donnée est en Espagne. Je l'ai mise quand même, et le virement est passé. Avant de faire pareil, montrez cette phrase à votre banque et demandez-lui si elle a une banque correspondante aux États-Unis.",
    },
    { type: "h2", id: "toujours-refuse", text: "Et si le virement bloque encore ?" },
    { type: "h3", text: "Il est « en attente » depuis plus de 3 jours" },
    {
      type: "p",
      text: "Normalement, ça passe vite : chez moi, moins de 24 heures. Si la ligne affiche toujours « Paiement automatique en attente » au bout de 3 jours, contactez votre banque. Demandez-lui de vérifier s'il n'y a pas, de son côté, une transaction à valider ou à accepter. Donnez-lui la date, le montant et la référence du paiement pour qu'elle le retrouve.",
    },
    { type: "h3", text: "Il est de nouveau refusé" },
    {
      type: "p",
      text: "Relisez d'abord le nom du titulaire, le numéro de compte et les deux codes SWIFT, caractère par caractère. Si tout est juste, relevez la date, le montant et la référence du paiement dans vos transactions, puis donnez-les à votre banque pour qu'elle cherche où le virement s'est arrêté.",
    },
    {
      type: "p",
      text: "Mes ventes viennent [du monde entier](/fr/blog/apps-pour-le-monde-entier), et cet argent doit ensuite arriver jusqu'à Abidjan. Si vous publiez depuis un pays où Google paie par virement international, posez la question à votre banque avant votre premier paiement. Ça m'aurait évité deux refus.",
    },
  ],
  faq: [
    {
      question: "Pourquoi Google Play affiche « Le compte est clôturé » alors que mon compte bancaire est ouvert ?",
      answer: "Dans mon cas, ce message est apparu après des virements refusés, alors que mon compte était ouvert. Il manquait les informations de la banque intermédiaire. Vérifiez aussi le nom du titulaire, le numéro de compte et le code SWIFT, qui doivent correspondre exactement à ceux de votre banque.",
    },
    {
      question: "Que faire si mon compte de paiement Google Play est suspendu ?",
      answer: "Si l'alerte suit un virement refusé, demandez à votre banque les informations nécessaires pour recevoir des dollars de l'étranger, puis ajoutez de nouveau votre compte bancaire dans Gérer le compte, Profil de paiement, Gérer les modes de paiement. Si l'alerte parle d'une vérification d'identité ou d'un document manquant, la cause est différente.",
    },
    {
      question: "Où trouver le code SWIFT de la banque intermédiaire ?",
      answer: "Auprès de votre propre banque. Demandez sa banque correspondante pour les dollars (USD), en précisant si votre compte est personnel ou professionnel, car la réponse peut changer.",
    },
    {
      question: "L'argent d'un virement Google Play refusé est-il perdu ?",
      answer: "Non, pas dans mon cas. Après chaque refus, le montant est revenu dans mon solde Google Play, et Google a relancé le virement une fois mes informations bancaires complétées.",
    },
    {
      question: "Combien de temps un paiement Google Play reste-t-il « en attente » ?",
      answer: "Chez moi, moins de 24 heures, une fois la banque intermédiaire ajoutée. Si votre virement est toujours en attente au bout de 3 jours, contactez votre banque et demandez-lui de vérifier s'il n'y a pas, de son côté, une transaction à valider ou à accepter.",
    },
    {
      question: "Le problème est-il le même avec AdSense ou AdMob ?",
      answer: "Je ne l'ai vécu que sur Google Play. Mais l'aide d'AdSense cite elle aussi l'absence de banque intermédiaire parmi les raisons fréquentes d'un virement rejeté.",
    },
  ],
};

export default content;
