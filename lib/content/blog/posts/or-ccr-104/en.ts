import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Error OR_CCR_104: why Google declines your prepaid card, and the fix",
  description: "Google declined my prepaid Visa card for the Play developer fee with error OR_CCR_104. What it means, which cards are affected, and the one that worked.",
  keyPoints: [
    "Error OR_CCR_104 means Google has identified your card as prepaid, a type of card it does not accept.",
    "A Visa or Mastercard logo is not enough: a card can work elsewhere and still be declined by Google because it is prepaid.",
    "My virtual Visa card from Wave, in Côte d'Ivoire, was declined with code OR_CCR_104 when I tried to pay for my Google Play developer account. A Coris Bank card linked to my bank account went through.",
    "Topping up the card or correcting the address does not fix error OR_CCR_104, because neither changes the type of card.",
    "To pay Google, use a debit or credit card linked to a bank account. Banks sell prepaid cards too, so ask before you order one.",
  ],
  body: [
    {
      type: "p",
      text: "I tried to pay for my Google Play developer account with my Visa card from Wave, a mobile money service used in West Africa. This is what the form told me:",
    },
    {
      type: "image",
      src: "/blog/or-ccr-104/carte-prepayee-refusee.webp",
      width: 1012,
      height: 812,
      alt: "Google's form for adding a credit or debit card, in French, with a red alert meaning: “Prepaid cards are not accepted. Use an accepted payment method. [OR_CCR_104]”. The card number, date and CVV are hidden.",
      caption: "My Google account is in French. The alert says: “Prepaid cards are not accepted. Use an accepted payment method.” The English wording may differ slightly. I hid the card number, date and CVV.",
    },
    {
      type: "p",
      text: "The short answer: Google does not take prepaid cards, even with a Visa logo on them. I ended up paying with a card from Coris Bank, linked to my bank account, and it went through.",
    },
    {
      type: "p",
      text: "If you are stuck on the same screen, here is where the error comes from, and how to pick a card Google will take.",
    },
    { type: "h2", id: "error", text: "What error OR_CCR_104 means" },
    {
      type: "p",
      text: "The message says nothing about your balance, your CVV or your address. What Google is turning down is the **type of card**. I could not find a Google page that explains the code, but the rule itself is in the help pages of several services:",
    },
    {
      type: "table",
      head: ["Google service", "What Google's help says"],
      rows: [
        ["Google Play Console ($25 registration)", "[No prepaid cards](https://support.google.com/googleplay/android-developer/answer/9875040?hl=en)"],
        ["Google Cloud", "[No prepaid cards](https://docs.cloud.google.com/billing/docs/how-to/payment-methods), and no debit cards that require two-factor authentication"],
        ["Google Workspace", "[No prepaid or virtual cards](https://knowledge.workspace.google.com/admin/billing/payment-options-in-my-country), in any country"],
      ],
      caption: "Google's published rules as of December 2026.",
    },
    {
      type: "p",
      text: "The same code also shows up in Google AI Studio, when you set up payment for the Gemini API. Developers have reported it [from Cameroon](https://discuss.ai.google.dev/t/payment-issue-from-cameroon-prepaid-cards-paypal-rejected-for-ai-studio-pay-as-you-go/180840) and [from Latin America](https://discuss.ai.google.dev/t/feature-request-allow-prepaid-cards-for-google-ai-studio-cloud-billing-in-latin-america-error-or-ccr-104/171285). So this is not only an African problem.",
    },
    { type: "h2", id: "cause", text: "Why a valid Visa card gets declined" },
    {
      type: "p",
      text: "At first I thought Google declined these cards because there was no bank behind them. That is not it. Wave's card in Côte d'Ivoire is [issued by a bank, Orabank](https://digitalmag.ci/wave-annonce-la-mise-en-service-officielle-de-la-carte-de-paiement-virtuelle-visa-en-cote-divoire/). It was declined anyway.",
    },
    {
      type: "p",
      text: "What matters is how the card is registered. The first digits of a card number identify the bank and the kind of card. Visa even offers merchants [a service that tells them whether a card is credit, debit or prepaid](https://developer.visa.com/capabilities/visa-bin-attribute-sharing-service/faq).",
    },
    {
      type: "image",
      src: "/blog/or-ccr-104/type-de-carte-en.webp",
      width: 1200,
      height: 560,
      alt: "Diagram: your card number gives its type. Credit: accepted. Debit, linked to a bank account: accepted. Prepaid, topped up before you pay: declined, OR_CCR_104.",
      caption: "All three cards carry the same logo. The type is what changes the answer.",
    },
    {
      type: "p",
      text: "Google does not say how it runs the check. One thing is certain, though: nothing you type in that form will change your card's type. Topping it up, correcting the address or entering the number again won't help.",
    },
    { type: "h2", id: "mobile-money", text: "Wave, Orange Money, MTN MoMo: which cards are prepaid?" },
    {
      type: "p",
      text: "In much of Africa, mobile money is often the simplest way to get a payment card: you create it in the app, without opening a bank account. But these cards are often prepaid. Here is what I could check:",
    },
    {
      type: "table",
      head: ["Card", "Network and issuer", "Type"],
      rows: [
        ["Wave, Côte d'Ivoire", "Visa, Orabank", "Declined as prepaid by Google (my case)"],
        ["Wave, Senegal", "Visa, Ecobank", "[Prepaid](https://www.wave.com/fr/terms_vv_sn_ecobank/), according to its terms of use"],
        ["Orange Bank, Côte d'Ivoire (topped up with Orange Money)", "Visa, Orange Bank", "[Prepaid](https://www.orange.ci/fr/carte-visa-new.html), according to Orange"],
        ["MTN MoMo, Côte d'Ivoire", "Mastercard", "[Prepaid](https://digitalmag.ci/fintech-lessentiels-a-savoir-sur-la-carte-virtuelle-prepayee-momo-mastercard/), according to the press"],
        ["MTN MoMo, Benin", "Mastercard, Orabank", "[Prepaid](https://www.osiris.sn/momo-mastercard-mtn-lance-la-phase-commerciale-de-sa-carte-bancaire-virtuelle.html), according to the press"],
      ],
      caption: "I only tested the Wave card from Côte d'Ivoire. Offers change, so check yours with its issuer. The linked pages are in French.",
    },
    {
      type: "p",
      text: "Your card isn't listed? Look for the word “prepaid” in its terms of use. If it is there, expect the same answer from Google.",
    },
    { type: "h2", id: "fix", text: "How to fix OR_CCR_104: a card linked to a bank account" },
    {
      type: "p",
      text: "For me, a Coris Bank card linked to my account solved it. But the bank's name alone won't tell you enough. Coris Bank sells [both Visa debit cards and a prepaid Visa card](https://cotedivoire.coris.bank/wp-content/uploads/2026/05/Conditions-de-banque-CBI-CI-avril_2026.pdf) called Coris Cash. Same bank, same logo, two types of card.",
    },
    { type: "h3", text: "What to ask your bank" },
    {
      type: "p",
      text: "Before you pay for a new card, ask these questions, in writing if you can:",
    },
    {
      type: "list",
      items: [
        "Is this a **debit or credit** card, and not a prepaid one?",
        "Is it linked directly to my bank account?",
        "Does it work for online payments abroad, in US dollars?",
        "Do I need to enable those payments or raise a limit?",
      ],
    },
    {
      type: "p",
      text: "For Google Cloud, add one more: does the card ask me to approve every online payment, by text message or in an app? Google Cloud does not take debit cards that require it.",
    },
    { type: "h3", text: "Add the new card" },
    {
      type: "p",
      text: "Go back to the same form and enter the new card. Write the cardholder name as it appears on the card, and the address as your bank has it on file.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Developer account: avoid borrowing someone's card",
      text: "To open a Play Console account, Google may ask for an ID and a credit card, [both under your legal name](https://support.google.com/googleplay/android-developer/answer/6112435). If it finds that information invalid, the $25 fee is not refunded.",
    },
    { type: "h2", id: "not-prepaid", text: "What if your card isn't prepaid?" },
    {
      type: "p",
      text: "It happens. One developer reported [the same refusal with a regular debit card](https://support.google.com/googleplay/android-developer/thread/463691769/issue-with-registration?hl=en), under a similar code, `OR_CCR_61`. If that is your case:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "ask your bank how the card is registered with Visa or Mastercard: debit, credit or prepaid;",
        "try another card, from a different bank if possible;",
        "if the bank confirms it is a debit card, contact Google support with the exact error code. Never send the full card number or the CVV.",
      ],
    },
    {
      type: "p",
      text: "Once you can pay Google, there is the other direction: getting paid for your apps. I got stuck there too, and wrote about [why Google Play rejected my payouts](/en/blog/google-play-payout-rejected-account-closed).",
    },
  ],
  faq: [
    {
      question: "What does error OR_CCR_104 mean?",
      answer: "Google has identified your card as prepaid and won't save it. The message says that prepaid cards are not accepted and asks you to use an accepted payment method, followed by the code [OR_CCR_104].",
    },
    {
      question: "Can I pay the Google Play developer fee with a Wave, Orange Money or MTN MoMo card?",
      answer: "Not if the card is prepaid: Google excludes prepaid cards for the $25 registration fee. In my case, Google declined the Wave Visa card from Côte d'Ivoire, then accepted a Coris Bank card linked to my bank account.",
    },
    {
      question: "Will topping up my card fix OR_CCR_104?",
      answer: "No. The error is about the type of card, not its balance. A prepaid card with plenty of money on it is still a prepaid card.",
    },
    {
      question: "What is the difference between a prepaid card and a debit card?",
      answer: "You top up a prepaid card before you pay, often without a bank account. A debit card takes the money straight from your bank account. Both can carry a Visa or Mastercard logo.",
    },
    {
      question: "Does Google accept virtual cards?",
      answer: "It depends on the service. Google Workspace refuses virtual cards in every country. For Play Console, Google's help page rules out prepaid cards, and many virtual cards are prepaid.",
    },
    {
      question: "Which card can I use to pay Google from Côte d'Ivoire?",
      answer: "A debit or credit card linked to a bank account and enabled for online payments abroad. When I paid for my developer account, a Coris Bank card linked to my account went through. Ask your bank to confirm that the card is not prepaid.",
    },
  ],
};

export default content;
