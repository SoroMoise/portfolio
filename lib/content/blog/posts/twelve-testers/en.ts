import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Finding 12 testers just to be allowed to publish on Google Play",
  description: "To publish on Google Play, you need 12 testers for 14 days. Friends and family, paid testers, then a swap between developers: what each method cost me and taught me.",
  keyPoints: [
    "A personal Google Play developer account created after November 13, 2023 must run a closed test with at least 12 testers opted in for 14 days in a row before publishing an app.",
    "For my first app, Simpli Code, I asked my coworkers and my brothers.",
    "For the second, Currency Converter Offline, I paid testers on a dedicated testing app: 11,000 FCFA.",
    "For the third, BG Remover, I used Testers Community: I test 3 apps from other developers, then the community tests mine, for free.",
    "The free swap between developers is enough to unlock publishing, but it brings no feedback on the app.",
  ],
  body: [
    {
      type: "p",
      text: "Before you can publish an app on Google Play with a personal developer account, you have to go through a closed test: at least **12 testers**, opted in for **14 days in a row**. When you publish on your own, it is often the first real hurdle. Here is how I got past it for my first three apps, and what each method taught me.",
    },
    { type: "h2", id: "rule", text: "The rule: 12 testers, 14 days" },
    {
      type: "p",
      text: "Google requires this step from personal developer accounts created after November 13, 2023. When you apply for production access, at least 12 testers must be opted in to the closed test, and must have stayed opted in without a break for the previous 14 days. You then apply for that access by answering a few questions about the test, the app and how ready it is. Until that is done, nobody can find the app on the Play Store.",
    },
    {
      type: "p",
      text: "The details are on [the Google Play help page](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).",
    },
    {
      type: "callout",
      variant: "warning",
      title: "14 days in a row, not 14 days in total",
      text: "If a tester opts out and you drop below 12, the 14 days are no longer continuous. It is safer to sign up a few more testers than the minimum.",
    },
    { type: "h2", id: "family", text: "First app, Simpli Code: friends and family" },
    {
      type: "p",
      text: "For [Simpli Code](/en/work/simpli-code), my first app, I did what many people do: I asked around. My coworkers, my brothers, people I knew. It worked, and I got my 12 testers.",
    },
    {
      type: "p",
      text: "But I realized something: the people close to us are not who our apps are for. They install them to please us, not because they need them. And asking for the same favor with every new app quickly gets awkward.",
    },
    { type: "h2", id: "paid", text: "Second app, Currency Converter Offline: paid testers" },
    {
      type: "p",
      text: "For [Currency Converter Offline](/en/work/currency-converter-offline), I didn't want to ask the same people again. So I paid testers on a dedicated testing app. The closed test cost me **11,000 FCFA**.",
    },
    {
      type: "p",
      text: "It is the simplest option: you pay, and you no longer have to find your testers. But you have to pay again for every new app.",
    },
    { type: "h2", id: "swap", text: "Third app, BG Remover: a swap between developers" },
    {
      type: "p",
      text: "For [BG Remover](/en/work/background-eraser), I discovered [Testers Community](https://play.google.com/store/apps/details?id=com.testerscommunity), a community testing app for developers. The idea is simple:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "I test 3 apps from other developers.",
        "In return, I can submit mine to the community.",
        "Other developers install it in turn, until it reaches 12 testers.",
      ],
    },
    {
      type: "p",
      text: "It is free, and it works. Since I found it, I have never paid for a closed test again: it is the one I use.",
    },
    { type: "h2", id: "catch", text: "The catch: no feedback" },
    {
      type: "p",
      text: "The free version has a limit: nobody has ever given me feedback. The testers are developers who, like me, install the app, open it and close it, just to complete their own tests. They meet Google's requirement, but they don't really test the app.",
    },
    {
      type: "p",
      text: "Testers Community also has a paid version, at 11,000 FCFA, with dedicated testers who give feedback as they go. I haven't tried it yet.",
    },
    {
      type: "table",
      head: ["Method", "Used for", "Cost", "Good to know"],
      rows: [
        ["Friends and family", "Simpli Code", "Free", "Awkward to ask again for every new app"],
        ["Paid testers", "Currency Converter Offline", "11,000 FCFA", "Paid again for every new app"],
        ["Swap between developers", "BG Remover and the ones after", "Free", "No feedback on the app"],
        ["Testers Community paid option", "Not tried yet", "11,000 FCFA", "Dedicated testers who give feedback"],
      ],
      caption: "The three methods I used to reach 12 testers, and the paid option I haven't tried yet.",
    },
    { type: "h2", id: "takeaway", text: "What I take away from it" },
    {
      type: "callout",
      variant: "lesson",
      title: "12 testers is the entry ticket, not a real test",
      text: "The closed test is there to unlock publishing. To know whether people like your app, you need people who take the time to use it.",
    },
    {
      type: "p",
      text: "Other apps offer the same swap between developers. Testers Community is the only one I have tried, and it works for me.",
    },
    {
      type: "p",
      text: "In the next part: why I chose to build apps for the whole world, not just for Côte d'Ivoire or Africa.",
    },
  ],
  faq: [
    {
      question: "How many testers do you need to publish an app on Google Play?",
      answer: "With a personal developer account created after November 13, 2023, at least 12 testers must be opted in to the closed test, without a break, for the 14 days before you apply for production access.",
    },
    {
      question: "Where can you find 12 testers for free?",
      answer: "Developer swap apps such as Testers Community let you test other people's apps in exchange for testers for yours. It is free, but in my case none of those testers gave me feedback.",
    },
    {
      question: "How much do paid testers cost?",
      answer: "For my second app, I paid 11,000 FCFA on a dedicated testing app. The paid option of Testers Community, with dedicated testers who give feedback, also costs 11,000 FCFA.",
    },
  ],
};

export default content;
