import type { PostContent } from "../../types";

const content: PostContent = {
  title: "A preview of every blog block, to check how they render",
  description: "A test draft that uses every kind of block, every inline mark, a cover and a series. It is never published.",
  keyPoints: [
    "This draft only shows up under next dev: the production build leaves it out everywhere.",
    "It shows every block in both themes, on mobile and on desktop.",
  ],
  body: [
    {
      type: "p",
      text: "This paragraph uses every mark: **bold**, *italic*, `code`, an [internal link](/en/work/tarifo), an [external link](https://nextjs.org) and nested marks: **a bold passage with an *italic* word**, or *an italic sentence with a [link](/en/blog)*. A lone asterisk, as in 5 * 3, stays text.",
    },
    { type: "h2", id: "text", text: "Text, lists and a quote" },
    { type: "h3", text: "A bulleted list" },
    {
      type: "list",
      items: ["An item with **bold**.", "An item with a [link](/en/work).", "An item with `code`."],
    },
    { type: "h3", text: "A numbered list" },
    {
      type: "list",
      ordered: true,
      items: ["Ship the app.", "Measure installs.", "Fix, then start again."],
    },
    { type: "quote", text: "An app people keep is an app that *answers* anywhere." },
    {
      type: "stats",
      items: [
        { value: "801", label: "installs" },
        { value: "7", label: "published apps" },
        { value: "20", label: "languages" },
      ],
    },
    { type: "h2", id: "images", text: "Images and a gallery" },
    {
      type: "image",
      src: "/blog/blocks-preview/installs.webp",
      alt: "The number 801 in large type, under the word \"installations\", next to a phone screen.",
      width: 1200,
      height: 800,
      caption: "An image in the text column, with a caption that takes **bold** and [links](/en/work).",
    },
    {
      type: "image",
      src: "/blog/blocks-preview/workspace.webp",
      alt: "Five phone screens fanned out on a dark grid backdrop.",
      width: 1600,
      height: 800,
      caption: "A wide image, reaching past the column on large screens.",
      wide: true,
    },
    {
      type: "gallery",
      images: [
        {
          src: "/blog/blocks-preview/screen-1.webp",
          alt: "Tarifo, the list of estimates.",
          width: 720,
          height: 1280,
        },
        {
          src: "/blog/blocks-preview/screen-2.webp",
          alt: "Tarifo, editing an estimate.",
          width: 720,
          height: 1280,
        },
        {
          src: "/blog/blocks-preview/screen-3.webp",
          alt: "Tarifo, the PDF preview.",
          width: 720,
          height: 1280,
        },
      ],
      caption: "Three portrait screenshots: side by side on desktop, a horizontal strip on mobile.",
    },
    { type: "h2", id: "code", text: "Code and a table" },
    {
      type: "code",
      language: "ts",
      filename: "lib/rates.ts",
      highlight: [3, 4, 11],
      code: `// Rates stay on the phone: the network only refreshes them.
export async function rates(): Promise<Rates> {
  const cached = await storage.get<Rates>("rates");
  if (cached && !isStale(cached)) return cached;

  try {
    const fresh = await fetchRates();
    await storage.set("rates", fresh);
    return fresh;
  } catch {
    return cached ?? bundledRates;
  }
}`,
    },
    {
      type: "code",
      language: "bash",
      code: `pnpm add shiki
pnpm build`,
    },
    {
      type: "table",
      caption: "A table with marks in its cells; it scrolls sideways on mobile.",
      head: ["App", "What runs on the phone", "Native language"],
      rows: [
        ["[BG Remover](/en/work/background-eraser)", "The AI cutout", "None"],
        ["[Noise Remover](/en/work/noise-remover)", "Voice cleanup", "**C++**"],
        ["[Deep Focus](/en/work/deep-focus)", "Distraction blocking", "*Kotlin*"],
      ],
    },
    { type: "h2", id: "callouts", text: "Callouts, an app and a video" },
    {
      type: "callout",
      variant: "tip",
      title: "A tip",
      text: "A callout's text takes marks: **bold**, *italic*, `code` and [links](/en/blog).",
    },
    {
      type: "callout",
      variant: "warning",
      title: "A warning",
      text: "This draft must never be published.",
    },
    {
      type: "callout",
      variant: "mistake",
      title: "A mistake to avoid",
      text: "Shipping without testing the app offline.",
    },
    {
      type: "callout",
      variant: "lesson",
      title: "A lesson learned",
      text: "The phone does the work; the network only refreshes.",
    },
    { type: "appCard", project: "tarifo" },
    { type: "divider" },
    { type: "youtube", id: "aqz-KE-bpKQ", title: "Big Buck Bunny (Blender Foundation)" },
    { type: "p", text: "End of the preview. The FAQ and the series navigation follow." },
  ],
  faq: [
    {
      question: "Will this draft be published?",
      answer: "No: it only exists to check how the blocks render.",
    },
  ],
};

export default content;
