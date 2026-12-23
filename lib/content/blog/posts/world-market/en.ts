import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Why my apps target the whole world, not just Côte d'Ivoire or Africa",
  description: "A single purchase from the United States earned me more than my first 7 months. The three reasons I aim for the world, what my sales say, and what this choice costs.",
  keyPoints: [
    "My apps target the whole world for three reasons: market size, purchasing power and payment habits.",
    "Leaving out test purchases, my paid Google Play orders come from the United States, Australia, the United Kingdom, Brazil, Mexico, Kuwait and the euro area.",
    "The United States alone accounts for about half of my Google Play revenue.",
    "A single Health Log lifetime purchase, in the United States, earned me $50.99 net, against $26.67 for my first 7 months.",
    "The price of this choice: worldwide competition, and translations that can sound unnatural in some languages.",
  ],
  body: [
    {
      type: "p",
      text: "My apps don't target only Côte d'Ivoire, or even Africa, but the whole world. Here are the three reasons for that choice, what my sales say about it after a year, and what it costs.",
    },
    {
      type: "image",
      src: "/blog/world-market/revenus-en.webp",
      width: 1200,
      height: 700,
      alt: "Two bars: $27 of net revenue for 7 months of sales, April to October 2026, and a bar almost twice as tall of $51 for a single purchase, on December 14, 2026, in the United States.",
      caption: "Google Play net revenue: my first 7 months, compared with a single Health Log lifetime purchase.",
    },
    { type: "h2", id: "reasons", text: "Three reasons to target the whole world" },
    { type: "h3", text: "Market size" },
    {
      type: "p",
      text: "An app published on Google Play can be found almost anywhere in the world. Limiting yourself to one country means missing out on most potential users.",
    },
    { type: "h3", text: "Purchasing power" },
    {
      type: "p",
      text: "Google Play lets you set a different price for each country. The price of the same subscription changes from one country to another, and it is higher where purchasing power is higher too.",
    },
    { type: "h3", text: "Payment habits" },
    {
      type: "p",
      text: "In Africa, people still pay little for in-app subscriptions. Aiming wider also means reaching users who already have that habit.",
    },
    { type: "h2", id: "numbers", text: "What my sales say" },
    {
      type: "p",
      text: "I went through every order in my Play Console since April 2026, leaving out my own test purchases. That leaves **15 paid orders**, split like this:",
    },
    {
      type: "table",
      head: ["Country", "Paid orders"],
      rows: [
        ["United States", "7"],
        ["Australia", "3"],
        ["United Kingdom", "1"],
        ["Brazil", "1"],
        ["Mexico", "1"],
        ["Kuwait", "1"],
        ["Euro area", "1"],
      ],
      caption: "Paid and processed orders on Google Play, April to December 2026, excluding test purchases.",
    },
    {
      type: "p",
      text: "The seven US orders bring in about $119 net, **about half** of my $238.96 of Google Play revenue. And the Health Log lifetime purchase on December 14 earned me $50.99 on its own: more than my first seven months combined.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Watch out for test purchases",
      text: "Of the 565 orders recorded since April, 486 were my own test purchases, at $0. Without setting them aside, it would look as if almost everything came from Côte d'Ivoire. More on that in the next part.",
    },
    { type: "h2", id: "cost", text: "What this choice costs" },
    { type: "h3", text: "Worldwide competition" },
    {
      type: "p",
      text: "Competition is worldwide too. You no longer measure yourself against the apps of your own country, but against those of the whole world.",
    },
    { type: "h3", text: "Translations that don't always sound natural" },
    {
      type: "p",
      text: "In some languages, a translation can sound clumsy or unnatural. And an app that looks badly translated inspires less trust: users are less willing to pay. AI keeps getting better, but it isn't perfect yet. I come back to this in the part about translating my Play Store listings.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "What I take away from it",
      text: "Targeting the whole world means more potential users and prices adapted to each country. In return, you have to accept tougher competition and take care of every language.",
    },
    {
      type: "p",
      text: "In the next part: my own downloads and testing were skewing my analytics, and I didn't notice.",
    },
  ],
  faq: [
    {
      question: "Should a mobile app target its local market or the whole world?",
      answer: "It depends on the app. For an app that is useful anywhere, targeting the whole world gives access to a bigger market and to users who pay more. In my case, my sales come from the United States, Australia, the United Kingdom, Brazil, Mexico, Kuwait and the euro area.",
    },
    {
      question: "Can you set a different price per country on Google Play?",
      answer: "Yes. Google Play lets you set a price per country for subscriptions and in-app purchases.",
    },
    {
      question: "What are the downsides of targeting the whole world?",
      answer: "Competition is worldwide, and translations can sound unnatural in some languages, which can make people less willing to pay.",
    },
  ],
};

export default content;
