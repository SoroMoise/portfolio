import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Tarifo is on Google Play: an estimate made on site, with no account and no signal",
  description: "After its closed testing phase, Tarifo is out for everyone. Why an estimates app rather than an invoicing one, and what a clean PDF generated on the phone takes.",
  keyPoints: [
    "Tarifo is a free Android estimates and invoices app for tradespeople and freelancers, available on Google Play.",
    "It works with no account and no connection: the PDF is generated on the phone, in A4 or US Letter.",
    "An accepted estimate becomes an invoice in one tap, with the same lines and the next number.",
    "Estimates and invoices are unlimited on the free tier; Pro adds the company's logo and colour.",
    "The app ships in 20 languages, Arabic included, and handles 53 currencies with their own decimals.",
  ],
  body: [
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
    { type: "p", text: "A few details took more work than they seem to:" },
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
  faq: [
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
};

export default content;
