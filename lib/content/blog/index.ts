/**
 * The blog: each post lives in its own folder under `posts/` (see `posts/index.ts`),
 * and this module is the one the rest of the site imports from.
 */
import type { Locale, Localized } from "@/lib/i18n/config";
import { draftSlugs, publishedSlugs, type PostId } from "./slugs";
import { series, type SeriesId } from "./series";
import type { Post, PostBlock } from "./types";
import { validate } from "./validate";
import { sources } from "./posts";

export * from "./types";
export { series, type SeriesId } from "./series";
export { parseInline, readingMinutes, stripInline, wordCount, type InlinePart } from "./inline";

const postSlugs: Record<PostId, Localized<string>> = { ...publishedSlugs, ...draftSlugs };

validate(sources);

/** Drafts exist under `next dev` only; `next build` runs in production and leaves them out. */
const showDrafts = process.env.NODE_ENV === "development";

/** Newest first; on the same day, the one listed first in `sources` comes first. */
export const sortedPosts: Post[] = sources
  .filter((source) => showDrafts || !source.draft)
  .map((source, index) => ({ post: { ...source, slug: postSlugs[source.id] }, index }))
  .sort((a, b) => b.post.published.localeCompare(a.post.published) || a.index - b.index)
  .map(({ post }) => post);

export function getPost(locale: Locale, slug: string): Post | undefined {
  return sortedPosts.find((p) => p.slug[locale] === slug);
}

/** The next older post, wrapping round to the newest; none when there is only one. */
export function nextPost(post: Post): Post | undefined {
  if (sortedPosts.length < 2) return undefined;
  const index = sortedPosts.findIndex((p) => p.id === post.id);
  return sortedPosts[(index + 1) % sortedPosts.length];
}

/** The post's path under each locale, for hreflang alternates and the sitemap. */
export function postPaths(post: Post): Localized<string> {
  return Object.fromEntries(
    Object.entries(post.slug).map(([locale, slug]) => [locale, `/blog/${slug}`]),
  ) as Localized<string>;
}

export function postsAboutProject(projectSlug: string): Post[] {
  return sortedPosts.filter((p) => p.project === projectSlug);
}

export type SeriesNav = {
  id: SeriesId;
  title: Localized<string>;
  part: number;
  total: number;
  /** The parts published so far (drafts too under `next dev`), in order. */
  parts: Post[];
  previous?: Post;
  next?: Post;
};

/** Where a post sits in its series, from the parts that are published. */
export function seriesNav(post: Post): SeriesNav | undefined {
  if (!post.series) return undefined;
  const { id, part, total } = post.series;
  const parts = sortedPosts
    .filter((p) => p.series?.id === id)
    .sort((a, b) => a.series!.part - b.series!.part);

  return {
    id,
    title: series[id].title,
    part,
    total,
    parts,
    previous: parts.findLast((p) => p.series!.part < part),
    next: parts.find((p) => p.series!.part > part),
  };
}

/** The `h2` of a body, for the table of contents. */
export function outline(blocks: PostBlock[]): Array<{ id: string; text: string }> {
  return blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
}
