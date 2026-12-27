import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Each new app takes me less time than the last: my React Native boilerplate",
  description: "How I pulled a React Native boilerplate out of my second app, and why it gets better with every new app thanks to three rules I give my AI agents.",
  keyPoints: [
    "My first two apps started from an empty React Native project, before I used AI to code.",
    "For the third, I pulled a boilerplate out of my second app, Currency Converter Offline: rn-starter, public on GitHub.",
    "Every new app starts from it: onboarding, paywall, subscriptions, ads, analytics, crash reporting, review prompt, 20 languages and a website are already there.",
    "Three rules, written in every project's instructions, send every bug fixed and every useful component back to the boilerplate.",
    "From 26 June to 21 December 2026, the boilerplate got 461 commits and 62 merged pull requests.",
  ],
  body: [
    {
      type: "p",
      text: "Each new app takes me less time than the last. The secret is not coding faster: I never start from scratch anymore, and every problem solved in one app benefits the next ones. Here is how it works.",
    },
    { type: "h2", id: "scratch", text: "My first two apps, built from scratch" },
    {
      type: "p",
      text: "For [Simpli Code](/en/work/simpli-code) and then [Currency Converter Offline](/en/work/currency-converter-offline), I started from an empty React Native project and built everything myself. That was before I used AI to code.",
    },
    { type: "h2", id: "boilerplate", text: "A boilerplate pulled out of my second app" },
    {
      type: "p",
      text: "For the third, I realised that starting from scratch every time would cost me far too much time. So on 26 June 2026, I copied Currency Converter Offline and removed everything specific to the converter: currencies, exchange rates, the calculator. What was left became **rn-starter**, my boilerplate, [public on GitHub](https://github.com/SoroMoise/rn-starter).",
    },
    {
      type: "p",
      text: "Today, every new app starts from it. Here is what it gets on day one:",
    },
    {
      type: "list",
      items: [
        "**Monetisation**: a RevenueCat paywall that shows the offer set up on the store, and AdMob ads (banner, interstitial, rewarded video) behind Google's consent form.",
        "**Tracking**: Firebase Analytics, Crashlytics for crashes, and Remote Config to tune ads, the paywall and the free tier without shipping an update.",
        "**Experience**: onboarding, light and dark themes, 20 languages, the Google Play review prompt, in-app updates and local notifications.",
        "**Website**: a static site in English and French, with the privacy policy and terms the app links to.",
        "**Release**: a workflow that sends the app to Google Play's internal test track when a pull request labelled \"release\" is merged.",
      ],
    },
    {
      type: "p",
      text: "Under the hood: Expo SDK 54, React Native 0.81, Expo Router, NativeWind, Zustand with MMKV, TanStack Query, and an optional backend on Cloudflare Workers.",
    },
    { type: "h2", id: "rules", text: "Three rules so the boilerplate improves with every app" },
    {
      type: "p",
      text: "A frozen boilerplate ages fast. The real gain comes from what happens next. All my code is now written with AI agents, and every project's instructions (its CLAUDE.md file) hold the boilerplate's link and three rules:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "When the agent fixes a bug that may also exist in the boilerplate, it opens a GitHub issue with every detail.",
        "If other apps already live may have the same bug, it also opens an issue in their repository.",
        "When an app gains a component or a feature that would help the others, an issue is opened on the boilerplate too.",
      ],
    },
    {
      type: "p",
      text: "Then, in a new conversation, the agent works through these issues: it updates the boilerplate, then fixes the apps affected. That is why every issue must hold every detail: the new conversation starts from the issue alone, without the original context.",
    },
    {
      type: "image",
      src: "/blog/rn-starter-boilerplate/cycle-en.webp",
      width: 1200,
      height: 500,
      alt: "Four-step diagram: an app in production, where a bug is fixed or a component added; a GitHub issue on the boilerplate and on the apps affected; a new conversation where the agent updates the boilerplate, then fixes the apps; the next app, which starts from the updated boilerplate. An arrow leads back to the first step.",
      caption: "Every app feeds the boilerplate, and every new app starts from the updated boilerplate.",
    },
    { type: "h2", id: "example", text: "A real example: the subscriber who fell back to the free tier" },
    {
      type: "p",
      text: "In December, a bug showed up in production in one of my apps: a user whose subscription had just renewed could find the app on the free tier, although they were paying. They saw ads, limits and the paywall until they left the app and came back.",
    },
    {
      type: "p",
      text: "The cause: at launch, the RevenueCat SDK first answers with what it has in its cache. When that cache is more than 3 days old and the subscription renewed in the meantime, it still holds the old expiry date, so the subscription reads as expired. The SDK does fetch the fresh answer, but only hands it to listeners registered with `addCustomerInfoUpdateListener`. The app had none.",
    },
    { type: "p", text: "The fix takes a few lines:" },
    {
      type: "code",
      language: "ts",
      code: `// services/api/purchaseService.ts
onCustomerInfoUpdate(listener: (customerInfo: CustomerInfo) => void): () => void {
  Purchases.addCustomerInfoUpdateListener(listener)
  return () => {
    Purchases.removeCustomerInfoUpdateListener(listener)
  }
},

// providers/SubscriptionProvider.tsx, before the effect that starts the store
useEffect(() => purchaseService.onCustomerInfoUpdate(applyCustomerInfo), [applyCustomerInfo])`,
    },
    {
      type: "p",
      text: "The bug was spotted in a single app, but the same code lives in every app built from the boilerplate. So the agent opened [an issue on rn-starter](https://github.com/SoroMoise/rn-starter/issues/64), with the cause, the fix, the traps to avoid and the checks to run by hand. The next apps will get it from the start.",
    },
    {
      type: "p",
      text: "Another example, on the feature side: for Noise Remover, I prepared a \"test\" label that sends a pull request that is still open to Google Play's internal test track, so I can try it on a phone before merging it. [Another issue](https://github.com/SoroMoise/rn-starter/issues/65) brings it to the boilerplate, with all the code it needs.",
    },
    { type: "h2", id: "result", text: "What it changes" },
    {
      type: "stats",
      items: [
        { value: "461", label: "commits in 6 months" },
        { value: "62", label: "merged pull requests" },
        { value: "20", label: "languages ready from the start" },
      ],
    },
    {
      type: "p",
      text: "A problem only gets solved once. From 26 June to 21 December 2026, the boilerplate got 461 commits, and every new app inherits all of these improvements on day one. That is why each one takes me less time than the last.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "What I take from it",
      text: "Never solve the same problem twice: write it down where your next app will find it.",
    },
    {
      type: "p",
      text: "In the next part: I translated my apps' Play Store listings into more than 80 languages, and not with Google Translate. I show you the tool I use.",
    },
  ],
  faq: [
    {
      question: "What is a boilerplate?",
      answer: "A starter project that already holds what all your apps share: navigation, payments, ads, analytics, translations. You copy it to start a new app instead of beginning from an empty project.",
    },
    {
      question: "Why pull a boilerplate out of an app that is already live?",
      answer: "Its code has already run in production: the paywall, ads and analytics have met real users and the store's rules. All that is left is to remove what belongs to the original app.",
    },
    {
      question: "How do you stop the same bug from coming back in several apps?",
      answer: "By reporting it where the shared code lives. In my projects, a fixed bug that may exist elsewhere becomes an issue on the boilerplate and on the live apps affected, with enough detail to be fixed in a new conversation.",
    },
    {
      question: "Is rn-starter free?",
      answer: "Yes. The repository is public on GitHub, under the MIT licence.",
    },
  ],
};

export default content;
