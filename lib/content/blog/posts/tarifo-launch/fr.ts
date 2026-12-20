import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Tarifo est sur Google Play : un devis fait sur place, sans compte ni réseau",
  description: "Après sa phase de test fermé, Tarifo est disponible pour tous. Pourquoi une application de devis plutôt que de factures, et ce que demande un PDF propre généré sur le téléphone.",
  keyPoints: [
    "Tarifo est une application Android gratuite de devis et de factures pour artisans et indépendants, disponible sur Google Play.",
    "Elle fonctionne sans compte et sans connexion : le PDF est généré sur le téléphone, en A4 ou US Letter.",
    "Un devis accepté devient une facture en un geste, avec les mêmes lignes et le numéro suivant.",
    "Devis et factures sont illimités en version gratuite ; la version Pro ajoute le logo et la couleur de l'entreprise.",
    "L'application est traduite en 20 langues, dont l'arabe, et gère 53 devises avec leurs propres décimales.",
  ],
  body: [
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
    { type: "p", text: "Quelques détails ont demandé plus de travail qu'il n'y paraît :" },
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
  faq: [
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
};

export default content;
