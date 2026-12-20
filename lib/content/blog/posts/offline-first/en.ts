import type { PostContent } from "../../types";

const content: PostContent = {
  title: "Offline-first as an engineering constraint, not an option",
  description: "My seven apps follow the same rule: the phone does the work. Why I made that choice, and what it looks like in practice, from on-device AI to PDFs generated on the phone.",
  keyPoints: [
    "The seven Codeur d'Ivoire apps process AI, audio, calculations and documents on the phone, with no account and no server.",
    "Offline is a constraint set at design time there, not a degraded mode bolted on at the end of a project.",
    "Its cost: native code (C++, Kotlin), durable local storage and sync that tolerates a missing network.",
    "Its payoff: an app that answers anywhere, instantly, with no user data to protect on a server.",
  ],
  body: [
    {
      type: "p",
      text: "Every app I publish under the name Codeur d'Ivoire follows the same rule: the phone does the work. AI, audio, calculations and documents are processed on the device. Nothing waits for a connection, no data goes to a server, and no app asks for an account.",
    },
    { type: "h2", id: "why", text: "Why make it a rule" },
    {
      type: "p",
      text: "It is not a matter of taste. An app that needs a connection, an account or a server to work is an app that gets uninstalled, wherever its user lives: a patchy network, a used-up data plan, airplane mode, or simply not wanting yet another account. So offline is not a degraded mode to bolt on at the end of a project. It is a constraint set from the first line, the same way security is in a banking application.",
    },
    { type: "h2", id: "in-practice", text: "What it looks like, app by app" },
    {
      type: "list",
      items: [
        "[BG Remover](/en/work/background-eraser): the AI cutout runs on the phone. No photo is uploaded, and after a one-time setup the app works offline.",
        "[Noise Remover](/en/work/noise-remover): voice cleanup goes through a native module written in C++.",
        "[Currency Converter Offline](/en/work/currency-converter-offline): 148 currencies kept in local storage, resynced when the signal returns.",
        "[Deep Focus](/en/work/deep-focus): distraction blocking relies on Android modules written in Kotlin.",
        "[Tarifo](/en/work/tarifo): estimates and invoices as PDFs generated on the device, with no account.",
      ],
    },
    { type: "h2", id: "cost", text: "What it costs" },
    {
      type: "p",
      text: "The rule has a price, and it is better to know it upfront. A server soaks up complexity; without one, that complexity moves into the app:",
    },
    {
      type: "list",
      items: [
        "Native code where JavaScript is not enough: C++ for audio, Kotlin for what Android allows no other way.",
        "Local storage that is the record and has to last, not a throwaway cache.",
        "Sync that tolerates absence: the network only refreshes local data when it is there.",
        "Models and resources to bundle or download once, with an eye on the app's size.",
      ],
    },
    { type: "h2", id: "payoff", text: "What it pays back" },
    {
      type: "p",
      text: "In return, the app answers instantly, anywhere, and has nothing to protect on a server since no data ever goes there. No account to create, no password to forget, no hosting bill that grows with the user count. For apps published in 20 languages and used in countries where the network is very uneven, that is the difference between an app people keep and one they uninstall.",
    },
  ],
  faq: [
    {
      question: "What is an offline-first app?",
      answer: "An app designed to work without a network first: data and processing live on the device, and a connection, when there is one, only refreshes data or shares it.",
    },
    {
      question: "Can an offline app use AI?",
      answer: "Yes. In BG Remover, the AI cutout runs on the phone: no photo is uploaded, and after a one-time setup the app works offline.",
    },
    {
      question: "What is the main cost of going offline-first?",
      answer: "The complexity a server would absorb moves into the app: native code where JavaScript is not enough, durable local storage and sync that tolerates a missing network.",
    },
  ],
};

export default content;
