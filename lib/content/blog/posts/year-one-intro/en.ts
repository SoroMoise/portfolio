import type { PostContent } from "../../types";

const content: PostContent = {
  title: "One year, nine apps and $255 earned: what I learned",
  description: "For 7 months, my apps earned me $27. Then things started to move. The real numbers from a year on Google Play, and the plan for an 11-part series.",
  keyPoints: [
    "In one year, I published 9 Android apps under the name Codeur d'Ivoire: 7 are live on Google Play and 2 are still in testing.",
    "They earned me a little over $255 in total: $238.96 in Google Play sales after Google's fee, and €16.29 in AdMob ads.",
    "From April to October 2026, my apps earned $27; November and the first 19 days of December brought in $212.",
    "Over the last 28 days, two apps made almost all of it: Health Log with $133 and Noise Remover with $73.",
    "This post opens an 11-part series: publishing, analytics, translation, ads, payouts, revenue and websites.",
  ],
  body: [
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
    { type: "p", text: "Seven are live for everyone on Google Play, two are still in testing:" },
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
  faq: [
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
};

export default content;
