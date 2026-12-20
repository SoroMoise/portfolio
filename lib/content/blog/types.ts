import type { Localized } from "@/lib/i18n/config";
import type { PostId } from "./slugs";
import type { SeriesId } from "./series";

/**
 * An image of a post, stored in `public/blog/<post-id>/`. Images are served as
 * they are (`images.unoptimized`), so size and compress them before adding
 * them, and give their real `width` and `height`: they reserve the space the
 * image takes before it loads. `alt` describes what the image shows, for
 * someone who cannot see it; it is required, never an empty string.
 */
export type PostImage = {
  src: `/blog/${string}`;
  alt: string;
  width: number;
  height: number;
};

/** Two, three or four of a kind: what a gallery or a row of key figures holds. */
type TwoToFour<T> = [T, T] | [T, T, T] | [T, T, T, T];

/**
 * The languages the code blocks are highlighted in, loaded once at build time.
 * Add one here (a Shiki language id) before using it in a post.
 */
export const codeLanguages = [
  "ts",
  "tsx",
  "js",
  "jsx",
  "json",
  "bash",
  "kotlin",
  "java",
  "swift",
  "dart",
  "cpp",
  "css",
  "html",
  "xml",
  "yaml",
  "toml",
  "groovy",
  "sql",
  "diff",
  "markdown",
  "text",
] as const;

export type CodeLanguage = (typeof codeLanguages)[number];

export const calloutVariants = ["tip", "warning", "mistake", "lesson"] as const;
export type CalloutVariant = (typeof calloutVariants)[number];

export type Stat = { value: string; label: string };

/**
 * Inline text inside a block understands four marks, nothing more: `code` in
 * backticks, **bold**, *italic* and [a label](/fr/work/tarifo) links. Bold,
 * italic and link labels can hold other marks. A link that starts with `/`
 * stays on the site; any other opens the external page.
 */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string }
  | {
      type: "code";
      language: CodeLanguage;
      code: string;
      /** Shown in the block's header instead of the language. */
      filename?: string;
      /** Line numbers to highlight, counted from 1. */
      highlight?: number[];
    }
  | ({
      type: "image";
      caption?: string;
      /** Wider than the text column, from `lg` up. */
      wide?: boolean;
    } & PostImage)
  | {
      type: "gallery";
      /** Side by side from `sm` up, a horizontal strip below: phone screenshots in portrait. */
      images: TwoToFour<PostImage>;
      caption?: string;
      wide?: boolean;
    }
  | { type: "callout"; variant: CalloutVariant; title: string; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "stats"; items: TwoToFour<Stat> }
  /** A card for one of the apps in `projects.ts`, by its slug. */
  | { type: "appCard"; project: string }
  | {
      type: "youtube";
      /** The video id, the `v` of `youtube.com/watch?v=…`. */
      id: string;
      title: string;
      /** Start time in seconds. */
      start?: number;
      /** A local thumbnail instead of YouTube's own (`hqdefault.jpg`). */
      poster?: Omit<PostImage, "alt">;
    }
  | { type: "divider" };

export type FaqItem = { question: string; answer: string };

/**
 * A post's cover: the same file in every language, its description in each.
 * JPEG or PNG only, because it is also the post's preview on social networks
 * and LinkedIn does not reliably show a WebP one.
 */
export type PostCover = Omit<PostImage, "alt" | "src"> & {
  src: `/blog/${string}.${"jpg" | "jpeg" | "png"}`;
  alt: Localized<string>;
};

/** What a post is, whatever the language: `posts/<id>/index.ts`. */
export type PostDetails = {
  /** The post's folder name, and its key in `slugs.ts`, which holds its URL slug per language. */
  id: PostId;
  /** ISO dates, `YYYY-MM-DD`. */
  published: string;
  updated?: string;
  tags: string[];
  /**
   * Shown by `next dev` only: a draft is left out of the production build,
   * from its page to the list, the sitemap, the RSS feeds and `/llms.txt`.
   */
  draft?: boolean;
  /** Slug of the project in `projects.ts` the post is about, if any. */
  project?: string;
  /**
   * Shown at the top of the post and on its row in the list, and used as its
   * Open Graph image. Best at 1200 × 630, the size social networks crop to.
   */
  cover?: PostCover;
  /** Part `part` of `total` in one of the series of `series.ts`. */
  series?: { id: SeriesId; part: number; total: number };
};

/** What a post says in one language: `posts/<id>/fr.ts` and `posts/<id>/en.ts`. */
export type PostContent = {
  title: string;
  /** The excerpt on the list, the meta description and the lead of the post. */
  description: string;
  /**
   * "Key points", shown above the body. Each one is a full sentence that
   * stands on its own, so a search snippet or an answer engine can quote it
   * without the paragraph around it.
   */
  keyPoints: string[];
  body: PostBlock[];
  /** Questions people actually ask, answered in a sentence or two. Also emitted as `FAQPage`. */
  faq?: FaqItem[];
};

/** A post with its text gathered per language, as `definePost` builds it. */
export type PostSource = PostDetails & {
  title: Localized<string>;
  description: Localized<string>;
  keyPoints: Localized<string[]>;
  body: Localized<PostBlock[]>;
  faq?: Localized<FaqItem[]>;
};

export type Post = PostSource & { slug: Localized<string> };
