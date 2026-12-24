import type { PostContent } from "../../types";

const content: PostContent = {
  title: "My own tests were skewing my stats, and I didn't notice",
  description: "Out of 565 orders in my Play Console, 486 were my own test purchases. How my phones and Google's robots inflated my numbers, and how I filter them out now.",
  keyPoints: [
    "Of the 565 orders recorded in my Play Console from April to December 2026, 486 were my own test purchases: more than 8 out of 10.",
    "My test phones were counted as real users, which inflated downloads, usage and purchases.",
    "When a new version goes up on Google Play, the pre-launch report's robots install the app and use it, adding even more fake data.",
    "The warning sign was a gap between the purchases in my dashboard and those in RevenueCat, which keeps test purchases apart.",
    "Today I filter out my test accounts and Google's robots, which I recognise by their identifier, before I analyse my numbers.",
  ],
  body: [
    {
      type: "p",
      text: "I thought my apps were taking off. In fact, the one using them most was me. Here is how my own tests skewed my stats, how I found out, and what I changed since.",
    },
    { type: "h2", id: "tool", text: "A dashboard to follow my apps" },
    {
      type: "p",
      text: "With 9 apps on Google Play, the numbers are scattered across several consoles. So I built myself a tool, **Apps Analyser**, that brings together data from Firebase, RevenueCat, Google Play, Google Analytics, Firestore and BigQuery. One screen to follow the downloads, usage and purchases of each app.",
    },
    {
      type: "image",
      src: "/blog/skewed-stats/apps-analyser-en.webp",
      width: 1200,
      height: 640,
      alt: "Diagram: six sources (Firebase, RevenueCat, Google Play, Google Analytics, Firestore and BigQuery) feed Apps Analyser, which excludes my test phones and Google's robots and keeps only the real numbers: downloads, usage and purchases.",
      caption: "Apps Analyser brings my data together, and now removes my tests and Google's robots from it.",
    },
    { type: "h2", id: "illusion", text: "Numbers that grew a little too well" },
    {
      type: "p",
      text: "On some apps, downloads and usage were climbing fast. I happened to be working on my Play Store listings (titles, icons, descriptions), so I connected the dots: my optimisations were finally paying off.",
    },
    { type: "h2", id: "warning", text: "The mismatch that tipped me off" },
    {
      type: "p",
      text: "Then I noticed that the purchases shown in Apps Analyser didn't match those in RevenueCat, the tool that handles subscriptions and in-app purchases in my apps.",
    },
    {
      type: "p",
      text: "RevenueCat leaves test purchases out of its charts: it keeps them apart, in its sandbox data. My tool was adding them to the real ones. Digging deeper, I found two culprits.",
    },
    { type: "h2", id: "tests", text: "Culprit one: my test phones" },
    {
      type: "p",
      text: "When you build an app, you test it all the time: you install it, reinstall it, check every screen and make purchases to be sure payment works. On Google Play, these test purchases cost nothing, but they are still recorded as orders. And my phones were counted as real users.",
    },
    {
      type: "table",
      head: ["App", "My test purchases"],
      rows: [
        ["[Currency Converter Offline](/en/work/currency-converter-offline)", "260"],
        ["[Noise Remover](/en/work/noise-remover)", "124"],
        ["[Deep Focus](/en/work/deep-focus)", "48"],
        ["[BG Remover](/en/work/background-eraser)", "40"],
        ["[Health Log](/en/work/health-log)", "14"],
        ["**Total**", "**486**"],
      ],
      caption: "My own test purchases, out of the 565 orders recorded in my Play Console from April to 22 December 2026.",
    },
    {
      type: "p",
      text: "So more than 8 orders out of 10 came from me. Since I made these purchases from Côte d'Ivoire, in CFA francs, a plain ranking by country would make it look like my top market. It is the other way round: my real sales all come from abroad, as I explain in [the previous part](/en/blog/apps-for-the-whole-world).",
    },
    { type: "h2", id: "robots", text: "Culprit two: Google's robots" },
    {
      type: "p",
      text: "When you upload a new version to Google Play, Google automatically runs a **pre-launch report**, as soon as its test lab has devices available. It installs the app on devices in its test lab, then a robot crawls it for several minutes: it types text, taps buttons, swipes through screens, then uninstalls the app ([Google Play help](https://support.google.com/googleplay/android-developer/answer/9842757)).",
    },
    {
      type: "p",
      text: "It is very useful to catch crashes before users do. But to Firebase and Google Analytics, these devices look like real users: new installs, sessions, screen views. The more versions you upload, the more these visits pile up.",
    },
    { type: "h2", id: "filter", text: "How I filter them out now" },
    {
      type: "p",
      text: "Now my test accounts and Google's robots are removed before any analysis. I recognise them by their identifier and filter them out when Apps Analyser brings the data together. The idea, simplified:",
    },
    {
      type: "code",
      language: "ts",
      code: `// Identifiers of my test phones and of Google's test devices
const excludedIds = new Set<string>([
  // ...
]);

// Only real users' data gets analysed
const realEvents = events.filter((event) => !excludedIds.has(event.userId));`,
    },
    { type: "h3", text: "Spotting Google's test devices inside the app" },
    {
      type: "p",
      text: "The pre-launch report runs on Firebase Test Lab. On Android, Test Lab exposes a system setting that lets the app know it is running on one of its devices ([Firebase documentation](https://firebase.google.com/docs/test-lab/android/android-studio)):",
    },
    {
      type: "code",
      language: "kotlin",
      code: `val testLabSetting = Settings.System.getString(contentResolver, "firebase.test.lab")
if ("true" == testLabSetting) {
    // The app is running on one of Google's test devices:
    // you can turn analytics off
}`,
    },
    {
      type: "p",
      text: "According to reports from developers, this setting may not always be there on pre-launch report devices. Filtering on the data side, by identifier, is therefore the safest option: even if a robot goes unnoticed in the app, it doesn't skew the numbers. And if your apps go through your own server, Firebase also publishes the IP ranges of its test devices.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "What I take from it",
      text: "A number that looks too good always deserves a second look. Since I started filtering out my tests, my numbers are less flattering, but at least they are true.",
    },
    {
      type: "p",
      text: "In the next part: each new app takes me less time than the one before. Here is how.",
    },
  ],
  faq: [
    {
      question: "Do test purchases count towards Google Play revenue?",
      answer: "No. Test purchases are not charged and bring in nothing. But they show up in the Play Console's order management, and a tool that adds up every order counts them as real purchases.",
    },
    {
      question: "Why do unknown devices use my app right after an update?",
      answer: "They are often the robots of the Google Play pre-launch report. When a new version is uploaded, Google installs the app on test devices, if it has some available, and crawls it automatically for several minutes.",
    },
    {
      question: "How do I keep Google's robots out of my stats?",
      answer: "Inside the app, Android lets you detect Firebase Test Lab devices through the firebase.test.lab system setting. On the data side, the safest option is to filter these devices out by their identifier before any analysis, just like your own test phones.",
    },
    {
      question: "Why doesn't RevenueCat show the same purchases as my dashboard?",
      answer: "RevenueCat's charts only show real purchases: test purchases stay apart, in the sandbox data. If your tool counts everything, the gap often comes from there.",
    },
  ],
};

export default content;
