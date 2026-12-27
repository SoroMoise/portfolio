import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Erreur OR_CCR_104 : pourquoi Google refuse votre carte prépayée, et que faire",
  description: "« Les cartes prépayées ne sont pas acceptées [OR_CCR_104] » : ma carte Wave refusée pour le compte développeur, la cause et la carte qui est passée.",
  keyPoints: [
    "L'erreur OR_CCR_104 veut dire que Google a reconnu une carte prépayée, et qu'il n'accepte pas ce type de carte.",
    "Le logo Visa ou Mastercard ne suffit pas : une carte peut fonctionner ailleurs et être refusée par Google parce qu'elle est prépayée.",
    "Ma carte Visa virtuelle Wave, en Côte d'Ivoire, a été refusée avec le code OR_CCR_104 quand j'ai voulu payer mon compte développeur Google Play. Une carte de Coris Bank liée à mon compte bancaire est passée.",
    "Recharger la carte ou corriger l'adresse ne règle pas l'erreur OR_CCR_104, parce que cela ne change pas le type de la carte.",
    "Pour payer Google, utilisez une carte de débit ou de crédit liée à un compte bancaire. Une carte vendue par une banque peut aussi être prépayée : posez la question avant de la commander.",
  ],
  body: [
    {
      type: "p",
      text: "J'ai voulu payer mon compte développeur Google Play avec ma carte Visa Wave. Voilà ce que le formulaire m'a répondu :",
    },
    {
      type: "image",
      src: "/blog/or-ccr-104/carte-prepayee-refusee.webp",
      width: 1012,
      height: 812,
      alt: "Formulaire Google « Ajouter une carte de crédit ou de débit », avec une alerte rouge : « Les cartes prépayées ne sont pas acceptées. Utilisez un mode de paiement accepté. [OR_CCR_104] ». Le numéro de carte, la date et le CVV sont masqués.",
      caption: "Le refus de ma carte Wave. J'ai masqué le numéro, la date et le CVV.",
    },
    {
      type: "p",
      text: "La réponse courte : Google n'accepte pas les cartes prépayées, même quand elles portent le logo Visa. J'ai finalement payé avec une carte de Coris Bank, liée à mon compte bancaire, et c'est passé.",
    },
    {
      type: "p",
      text: "Si vous êtes bloqué au même endroit, voici d'où vient ce refus, et comment choisir une carte que Google acceptera.",
    },
    { type: "h2", id: "erreur", text: "Ce que veut dire l'erreur OR_CCR_104" },
    {
      type: "p",
      text: "Le message ne parle ni du solde, ni du CVV, ni de l'adresse. C'est le **type de carte** qui est refusé. Je n'ai pas trouvé de page de Google qui explique ce code, mais la règle, elle, est écrite dans l'aide de plusieurs services :",
    },
    {
      type: "table",
      head: ["Service Google", "Ce que dit l'aide de Google"],
      rows: [
        ["Google Play Console (inscription à 25 $)", "[Cartes prépayées refusées](https://support.google.com/googleplay/android-developer/answer/9875040?hl=fr)"],
        ["Google Cloud", "[Cartes prépayées refusées](https://docs.cloud.google.com/billing/docs/how-to/payment-methods), tout comme les cartes de débit qui exigent une double authentification"],
        ["Google Workspace", "[Cartes prépayées et cartes virtuelles refusées](https://knowledge.workspace.google.com/admin/billing/payment-options-in-my-country), dans tous les pays"],
      ],
      caption: "Les règles affichées par Google en décembre 2026.",
    },
    {
      type: "p",
      text: "Le même code apparaît aussi dans Google AI Studio, quand on veut payer l'API Gemini. Des développeurs l'ont signalé [depuis le Cameroun](https://discuss.ai.google.dev/t/payment-issue-from-cameroon-prepaid-cards-paypal-rejected-for-ai-studio-pay-as-you-go/180840) et [depuis l'Amérique latine](https://discuss.ai.google.dev/t/feature-request-allow-prepaid-cards-for-google-ai-studio-cloud-billing-in-latin-america-error-or-ccr-104/171285). Le problème ne se limite donc pas à l'Afrique.",
    },
    { type: "h2", id: "cause", text: "Pourquoi une carte Visa valide est refusée" },
    {
      type: "p",
      text: "Au début, je pensais que Google refusait ces cartes parce qu'il n'y avait pas de banque derrière. Ce n'est pas la bonne explication. La carte Wave de Côte d'Ivoire est [émise par une banque, Orabank](https://digitalmag.ci/wave-annonce-la-mise-en-service-officielle-de-la-carte-de-paiement-virtuelle-visa-en-cote-divoire/). Elle a été refusée quand même.",
    },
    {
      type: "p",
      text: "Ce qui compte, c'est la façon dont la carte est déclarée. Les premiers chiffres du numéro indiquent la banque et la catégorie de la carte. Visa propose d'ailleurs aux marchands [un service qui dit si une carte est de crédit, de débit ou prépayée](https://developer.visa.com/capabilities/visa-bin-attribute-sharing-service/faq).",
    },
    {
      type: "image",
      src: "/blog/or-ccr-104/type-de-carte-fr.webp",
      width: 1200,
      height: 560,
      alt: "Schéma : le numéro de votre carte donne son type. Crédit : acceptée. Débit, liée à un compte bancaire : acceptée. Prépayée, à recharger avant de payer : refusée, OR_CCR_104.",
      caption: "Le logo est le même sur les trois cartes. C'est le type qui change la réponse.",
    },
    {
      type: "p",
      text: "Google n'explique pas comment il fait la vérification. Mais une chose est sûre : vous ne pouvez pas changer le type d'une carte depuis le formulaire. Recharger la carte, corriger l'adresse ou saisir le numéro une deuxième fois n'y fera rien.",
    },
    { type: "h2", id: "mobile-money", text: "Wave, Orange Money, MTN MoMo : quelles cartes sont prépayées ?" },
    {
      type: "p",
      text: "En Afrique, le mobile money est souvent le moyen le plus simple d'avoir une carte de paiement : on la crée dans l'application, sans ouvrir de compte en banque. Mais ces cartes sont souvent prépayées. Voici ce que j'ai pu vérifier :",
    },
    {
      type: "table",
      head: ["Carte", "Réseau et émetteur", "Type"],
      rows: [
        ["Wave, Côte d'Ivoire", "Visa, Orabank", "Refusée comme prépayée par Google (mon cas)"],
        ["Wave, Sénégal", "Visa, Ecobank", "[Prépayée](https://www.wave.com/fr/terms_vv_sn_ecobank/), d'après ses conditions d'utilisation"],
        ["Orange Bank, Côte d'Ivoire (rechargeable par Orange Money)", "Visa, Orange Bank", "[Prépayée](https://www.orange.ci/fr/carte-visa-new.html), d'après Orange"],
        ["MTN MoMo, Côte d'Ivoire", "Mastercard", "[Prépayée](https://digitalmag.ci/fintech-lessentiels-a-savoir-sur-la-carte-virtuelle-prepayee-momo-mastercard/), d'après la presse"],
        ["MTN MoMo, Bénin", "Mastercard, Orabank", "[Prépayée](https://www.osiris.sn/momo-mastercard-mtn-lance-la-phase-commerciale-de-sa-carte-bancaire-virtuelle.html), d'après la presse"],
      ],
      caption: "Je n'ai testé que la carte Wave de Côte d'Ivoire. Les offres changent : vérifiez la vôtre auprès de l'émetteur.",
    },
    {
      type: "p",
      text: "Votre carte n'est pas dans la liste ? Cherchez le mot « prépayée » dans ses conditions d'utilisation. S'il y est, attendez-vous au même refus.",
    },
    { type: "h2", id: "solution", text: "Comment régler l'erreur OR_CCR_104 : une carte liée à un compte bancaire" },
    {
      type: "p",
      text: "Dans mon cas, une carte de Coris Bank liée à mon compte a réglé le problème. Mais attention, le nom de la banque ne suffit pas. Coris Bank vend [des cartes Visa de débit et une carte Visa prépayée](https://cotedivoire.coris.bank/wp-content/uploads/2026/05/Conditions-de-banque-CBI-CI-avril_2026.pdf), la Coris Cash. Même banque, même logo, mais deux types de cartes.",
    },
    { type: "h3", text: "Les questions à poser à votre banque" },
    {
      type: "p",
      text: "Avant de payer pour une nouvelle carte, posez ces questions, de préférence par écrit :",
    },
    {
      type: "list",
      items: [
        "Est-ce une carte **de débit ou de crédit**, et pas une carte prépayée ?",
        "Est-elle liée directement à mon compte bancaire ?",
        "Fonctionne-t-elle pour les paiements en ligne à l'étranger, en dollars ?",
        "Faut-il activer ces paiements ou augmenter un plafond ?",
      ],
    },
    {
      type: "p",
      text: "Pour Google Cloud, ajoutez une question : la carte demande-t-elle une validation à chaque paiement en ligne, par SMS ou dans l'application ? Google Cloud refuse les cartes de débit qui l'exigent.",
    },
    { type: "h3", text: "Ajouter la nouvelle carte" },
    {
      type: "p",
      text: "Revenez au même formulaire et saisissez la nouvelle carte. Écrivez le nom du titulaire comme sur la carte, et l'adresse comme votre banque l'a enregistrée.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Compte développeur : évitez la carte d'un proche",
      text: "Pour ouvrir un compte Play Console, Google peut demander une pièce d'identité et une carte de crédit, [toutes les deux à votre nom légal](https://support.google.com/googleplay/android-developer/answer/6112435). Si ces informations sont jugées invalides, les 25 $ ne sont pas remboursés.",
    },
    { type: "h2", id: "pas-prepayee", text: "Et si votre carte n'est pas prépayée ?" },
    {
      type: "p",
      text: "Ça arrive aussi. Un développeur a signalé [le même refus avec une carte de débit classique](https://support.google.com/googleplay/android-developer/thread/463691769/issue-with-registration?hl=fr), sous un code voisin, `OR_CCR_61`. Dans ce cas :",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "demandez à votre banque sous quel type la carte est déclarée chez Visa ou Mastercard : débit, crédit ou prépayée ;",
        "essayez une autre carte, si possible d'une autre banque ;",
        "si la banque confirme que la carte est bien de débit, contactez l'assistance de Google avec le code d'erreur exact. N'envoyez jamais le numéro complet de la carte ni le CVV.",
      ],
    },
    {
      type: "p",
      text: "Une fois Google payé, il reste l'autre sens : recevoir l'argent de vos apps. Là aussi, j'ai été bloqué, et j'ai raconté [pourquoi Google Play refusait mes virements](/fr/blog/virement-google-play-refuse-compte-cloture).",
    },
  ],
  faq: [
    {
      question: "Que signifie l'erreur OR_CCR_104 ?",
      answer: "Google a reconnu votre carte comme une carte prépayée et refuse de l'enregistrer. Le message complet est « Les cartes prépayées ne sont pas acceptées. Utilisez un mode de paiement accepté. [OR_CCR_104] ».",
    },
    {
      question: "Peut-on payer le compte développeur Google Play avec une carte Wave, Orange Money ou MTN MoMo ?",
      answer: "Pas si la carte est prépayée : Google l'exclut pour les frais d'inscription de 25 $. Chez moi, Google a refusé la carte Visa Wave de Côte d'Ivoire, puis accepté une carte de Coris Bank liée à mon compte bancaire.",
    },
    {
      question: "Faut-il recharger la carte pour faire disparaître l'erreur OR_CCR_104 ?",
      answer: "Non. L'erreur porte sur le type de la carte, pas sur son solde. Une carte prépayée bien rechargée reste une carte prépayée.",
    },
    {
      question: "Quelle est la différence entre une carte prépayée et une carte de débit ?",
      answer: "Une carte prépayée se recharge avant de payer, souvent sans compte bancaire. Une carte de débit prend l'argent directement sur votre compte bancaire. Les deux peuvent porter le logo Visa ou Mastercard.",
    },
    {
      question: "Google accepte-t-il les cartes virtuelles ?",
      answer: "Cela dépend du service. Google Workspace refuse les cartes virtuelles dans tous les pays. Pour la Play Console, l'aide de Google exclut les cartes prépayées, et beaucoup de cartes virtuelles le sont.",
    },
    {
      question: "Quelle carte utiliser pour payer Google depuis la Côte d'Ivoire ?",
      answer: "Une carte de débit ou de crédit liée à un compte bancaire, activée pour les paiements en ligne à l'étranger. Pour payer mon compte développeur, une carte de Coris Bank liée à mon compte est passée. Demandez à votre banque de confirmer que la carte n'est pas prépayée.",
    },
  ],
};

export default content;
