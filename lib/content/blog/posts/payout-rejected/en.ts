import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Google Play payout rejected, “account closed”: my intermediary bank was missing",
  description: "Google Play rejected my payouts and said my bank account was closed. It was open. What was missing from the form, and the steps that fixed it.",
  keyPoints: [
    "Play Console can say your bank account is closed when it is actually open.",
    "In my case, Google Play payouts were rejected because I had not entered an intermediary bank.",
    "To unblock my payouts, I asked my bank for its correspondent bank for US dollars, then added my bank account again with those details.",
    "Once I had added the account again, my payout was confirmed in under 24 hours. If yours stays pending for more than 3 days, call your bank.",
    "The intermediary bank's SWIFT code goes alongside your own bank's code. It does not replace it.",
    "At BDU-CI, in Côte d'Ivoire, the correspondent bank given to individuals for US dollars is BMCE Bank International, in Madrid.",
  ],
  body: [
    {
      type: "p",
      text: "Google tried twice to pay me for my apps. Both wire transfers were rejected. When I opened my payments profile in Play Console, this was waiting at the top of the page:",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/compte-suspendu.webp",
      width: 1268,
      height: 174,
      alt: "Red alert in the French Play Console, meaning: “You can't currently receive payments because your payments account is suspended.”",
      caption: "My Play Console is in French. It says: “You can't currently receive payments because your payments account is suspended.” The English wording may differ slightly.",
    },
    {
      type: "p",
      text: "If you see the same thing, take a breath: your money isn't gone. Mine went back to my Google Play balance after each rejection, and it is now in my bank account. One piece of information was missing from the form, in a section Google keeps collapsed.",
    },
    { type: "h2", id: "error", text: "“The account is closed”, except it wasn't" },
    {
      type: "p",
      text: "Further down the same page, under my bank account, there was a second error, in red:",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/compte-cloture.webp",
      width: 966,
      height: 462,
      alt: "The payment method box in the French Play Console: under the bank account, whose number is hidden, a red message says “Le compte est clôturé”, meaning the account is closed.",
      caption: "“Le compte est clôturé” means “The account is closed”. I hid the account number.",
    },
    {
      type: "p",
      text: "My account was not closed: my bank's app showed it as usual.",
    },
    {
      type: "p",
      text: "After the first rejection, Google tried again with my second account, at the same bank. Rejected too. Two open accounts, two rejections: the account itself wasn't the problem. Google gave no other explanation.",
    },
    { type: "h2", id: "cause", text: "The cause: no intermediary bank" },
    {
      type: "p",
      text: "I went to my branch, at BDU-CI. The answer was short: an international transfer needs an **intermediary bank**. They handed me a sheet listing their correspondent banks abroad.",
    },
    {
      type: "p",
      text: "Google sends me US dollars, and my bank is in Abidjan. In between, a third bank receives the money and passes it on to mine. It is called an intermediary bank or a correspondent bank, and both names mean the same thing here. I hadn't entered it anywhere.",
    },
    {
      type: "p",
      text: "Google does mention it, just not here: [AdSense's help page on wire transfers](https://support.google.com/adsense/answer/6025222?hl=en) lists missing intermediary bank details among the common reasons for a rejection. I wish Play Console said so when it happens.",
    },
    { type: "h2", id: "fix", text: "How I got my Google Play payouts working again" },
    { type: "h3", text: "1. Ask your bank for the right details" },
    {
      type: "p",
      text: "On my bank's sheet, the correspondent bank depends on the currency, and on whether you are an individual or a company. Here is what I suggest asking for, in writing if you can:",
    },
    {
      type: "list",
      items: [
        "the name and SWIFT code of the correspondent bank **for receiving US dollars (USD)**, saying whether your account is personal or business;",
        "your own bank's SWIFT code;",
        "your full account number on an official document, so you can copy it without guessing.",
      ],
    },
    {
      type: "p",
      text: "At BDU-CI, for an individual receiving US dollars, it is **BMCE Bank International**, in Madrid, SWIFT code `BMCEESMM`. My sheet dates from 2021, so if you use the same bank, ask them to confirm it still applies.",
    },
    { type: "h3", text: "2. Add the bank account again" },
    {
      type: "p",
      text: "In Play Console, open the page to manage your account, then **Payments profile**. In the payment method box, follow the link to manage payment methods, then add a payment method.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/profil-de-paiement.webp",
      width: 1370,
      height: 726,
      alt: "The payments profile page in the French Play Console, with the suspended account alert at the top and the link “Gérer les modes de paiement” (manage payment methods) circled in green, under the account closed message.",
      caption: "The payments profile, with both errors. The link to follow is circled in green. Amounts and numbers are hidden.",
      wide: true,
    },
    { type: "h3", text: "3. Open the “Intermediary bank” section" },
    {
      type: "p",
      text: "This is Google's form. When it opens, the **Intermediary bank** section (“Banque intermédiaire”) is collapsed, and its fields are marked optional. You can save the whole form without ever opening it, and that is exactly where the fix was. Click the small arrow to expand it:",
    },
    {
      type: "gallery",
      images: [
        {
          src: "/blog/payout-rejected/formulaire-section-repliee.webp",
          width: 620,
          height: 1448,
          alt: "Google's form for adding wire transfer details, in French: the intermediary bank section is collapsed, circled in green, with an arrow pointing at the button that expands it.",
        },
        {
          src: "/blog/payout-rejected/formulaire-banque-intermediaire.webp",
          width: 620,
          height: 1448,
          alt: "The same form with the section expanded. Six numbered markers: 1 account holder name, 2 bank name, 3 SWIFT code, 4 account number, 5 intermediary bank name, 6 intermediary bank BIC/SWIFT code.",
        },
      ],
      caption: "Left, the section as Google shows it, collapsed. Right, once opened. The numbers match the table below.",
    },
    {
      type: "p",
      text: "I entered my own bank's details as I had the first time, then the intermediary bank's:",
    },
    {
      type: "table",
      head: ["Field in the form", "What to enter"],
      rows: [
        ["1. Account holder name (“Nom associé au compte bancaire”)", "Your name, exactly as it appears on your bank document"],
        ["2. Bank name (“Nom de la banque”)", "**Your own** bank (BDU-CI for me)"],
        ["3. Bank SWIFT code (“Code Swift d'identification de la banque”)", "**Your own** bank's SWIFT code"],
        ["4. Account number (“Numéro de compte”)", "The one on your bank document, entered twice"],
        ["5. Intermediary bank name (“Nom de la banque intermédiaire”)", "The correspondent bank (BMCE Bank International for me)"],
        ["6. Intermediary bank BIC/SWIFT code (“Code BIC/SWIFT de la banque intermédiaire”)", "The correspondent bank's code (`BMCEESMM` for me)"],
      ],
      caption: "The fields for an account in Côte d'Ivoire. They can vary with your country.",
    },
    {
      type: "p",
      text: "Before saving, check that the box to set this as your **primary payment method** is ticked. Otherwise, Google could keep using the old account.",
    },
    {
      type: "callout",
      variant: "mistake",
      title: "The mistake I almost made",
      text: "I thought the intermediary bank's SWIFT code went in place of my own bank's. You need both, each in its own field.",
    },
    { type: "h2", id: "result", text: "The transfer went through in under 24 hours" },
    {
      type: "p",
      text: "Then a new line showed up in my transactions: “Paiement automatique en attente”, an automatic payment that is pending. That is what you see once Google has started the transfer and it hasn't gone through yet.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/virement-en-attente.webp",
      width: 1040,
      height: 194,
      alt: "A line in the French Play Console statement: automatic payment pending, wire transfer to the bank account, with the number, amount and reference hidden.",
      caption: "The new transfer from Google, as shown in the list of transactions.",
    },
    {
      type: "p",
      text: "It didn't stay that way for long. Less than 24 hours later, “en attente” was gone: the line now read “Paiement automatique”, and the amount had been taken out of my Google Play balance.",
    },
    {
      type: "image",
      src: "/blog/payout-rejected/virement-effectue.webp",
      width: 1065,
      height: 106,
      alt: "A line in the French Play Console statement, dated 23 Dec 2026: automatic payment, wire transfer to the bank account, with the number and reference hidden.",
      caption: "The same transfer, confirmed. I hid the account number and the reference.",
    },
    {
      type: "p",
      text: "This time, the money reached my account.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Google asks for an intermediary bank in the United States",
      text: "The form says so, and so does AdSense's help page. The one my bank gave me is in Spain. I entered it anyway, and the transfer went through. Before you do the same, show that sentence to your bank and ask whether it has a correspondent bank in the United States.",
    },
    { type: "h2", id: "still-rejected", text: "What if the payout is still stuck?" },
    { type: "h3", text: "It has been pending for more than 3 days" },
    {
      type: "p",
      text: "It normally goes through quickly: in my case, in under 24 hours. If the line still shows the payment as pending after 3 days, contact your bank. Ask them to check whether there is a transaction on their side waiting to be approved or accepted. Give them the date, amount and reference of the payment so they can find it.",
    },
    { type: "h3", text: "It is rejected again" },
    {
      type: "p",
      text: "First, reread the account holder name, the account number and both SWIFT codes, one character at a time. If everything is right, note the date, amount and reference of the payment in your transactions, and give them to your bank so it can trace where the transfer stopped.",
    },
    {
      type: "p",
      text: "My sales come [from all over the world](/en/blog/apps-for-the-whole-world), and that money then has to reach Abidjan. If you publish from a country Google pays by international wire transfer, ask your bank about it before your first payout. It would have saved me two rejections.",
    },
  ],
  faq: [
    {
      question: "Why does Google Play say my bank account is closed when it is open?",
      answer: "In my case, the message appeared after rejected transfers, while my account was open. The intermediary bank details were missing. Also check the account holder name, the account number and the SWIFT code, which must match your bank's records exactly.",
    },
    {
      question: "What should I do if my Google Play payments account is suspended?",
      answer: "If the alert follows a rejected transfer, ask your bank for the details it needs to receive US dollars from abroad, then add your bank account again from your payments profile in Play Console. If the alert mentions identity verification or a missing document, the cause is a different one.",
    },
    {
      question: "Where do I find the intermediary bank's SWIFT code?",
      answer: "From your own bank. Ask for its correspondent bank for US dollars (USD), and say whether your account is personal or business, because the answer can differ.",
    },
    {
      question: "Is the money from a rejected Google Play payout lost?",
      answer: "No, not in my case. After each rejection, the amount went back to my Google Play balance, and Google sent the transfer again once my bank details were complete.",
    },
    {
      question: "How long does a Google Play payout stay pending?",
      answer: "In my case, less than 24 hours, once the intermediary bank was added. If your payout is still pending after 3 days, contact your bank and ask them to check whether there is a transaction on their side waiting to be approved or accepted.",
    },
    {
      question: "Does the same problem happen with AdSense or AdMob?",
      answer: "I have only had it with Google Play. But AdSense's help page also lists missing intermediary bank details among the common reasons for a rejected wire transfer.",
    },
  ],
};

export default content;
