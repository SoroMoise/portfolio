import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { getProject } from "../projects";
import { draftSlugs, publishedSlugs, type PostId } from "./slugs";
import type { PostSource } from "./types";

const postsDir = join(process.cwd(), "lib", "content", "blog", "posts");

/** Ids the post page gives its own sections; an `h2` must not take one. */
const reservedIds = new Set([
  "main",
  "post-title",
  "post-key-points",
  "post-contents",
  "post-series",
  "faq",
  "post-project",
  "post-author",
]);

/**
 * Checks what the types cannot, when the module loads: during `next build`,
 * a mistake fails the build with a message rather than shipping a broken
 * image, a dead app card or a series that skips a part.
 */
export function validate(posts: PostSource[]): void {
  const errors: string[] = [];

  // Each post lives in posts/<id>/ and is listed once in posts/index.ts.
  const folders = readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const ids = posts.map((post) => post.id);
  for (const folder of folders) {
    if (!ids.includes(folder as PostId)) {
      errors.push(`posts/${folder}: not listed in posts/index.ts, or its id is not "${folder}"`);
    }
  }
  for (const id of new Set(ids)) {
    if (!folders.includes(id)) errors.push(`${id}: no folder posts/${id}/ holds this id`);
    if (ids.indexOf(id) !== ids.lastIndexOf(id)) errors.push(`${id}: listed more than once in posts/index.ts`);
  }
  for (const id of Object.keys({ ...publishedSlugs, ...draftSlugs })) {
    if (!ids.includes(id as PostId)) errors.push(`${id}: has slugs in slugs.ts but no post`);
  }

  const parts = new Map<string, Map<number, PostId>>();

  for (const post of posts) {
    const at = (where: string) => `${post.id}${where ? ` (${where})` : ""}`;
    const checkImage = (src: string, where: string) => {
      if (!src.startsWith(`/blog/${post.id}/`)) {
        errors.push(`${at(where)}: ${src} is not in public/blog/${post.id}/`);
      } else if (!existsSync(join(process.cwd(), "public", src))) {
        errors.push(`${at(where)}: public${src} does not exist`);
      }
    };

    if (!post.draft && post.id in draftSlugs) {
      errors.push(`${at("")}: published, so its slugs move from draftSlugs to publishedSlugs in slugs.ts`);
    }
    if (post.project && !getProject(post.project)) {
      errors.push(`${at("")}: no project "${post.project}" in projects.ts`);
    }
    if (post.cover) checkImage(post.cover.src, "cover");

    if (post.series) {
      const { id, part, total } = post.series;
      if (!Number.isInteger(part) || part < 1 || part > total) {
        errors.push(`${at("series")}: part ${part} is outside 1 to ${total}`);
      }
      const seen = parts.get(id) ?? new Map<number, PostId>();
      if (seen.has(part)) errors.push(`${at("series")}: part ${part} of ${id} is also ${seen.get(part)}`);
      seen.set(part, post.id);
      parts.set(id, seen);
      const other = posts.find((p) => p.series?.id === id && p.series.total !== total);
      if (other) errors.push(`${at("series")}: total ${total} differs from ${other.id}'s`);
    }

    for (const [locale, blocks] of Object.entries(post.body)) {
      const ids = new Set<string>();
      blocks.forEach((block, index) => {
        const where = `${locale} block ${index + 1}, ${block.type}`;
        switch (block.type) {
          case "h2":
            if (ids.has(block.id) || reservedIds.has(block.id)) {
              errors.push(`${at(where)}: the id "${block.id}" is already taken`);
            }
            ids.add(block.id);
            break;
          case "image":
            checkImage(block.src, where);
            break;
          case "gallery":
            block.images.forEach((image) => checkImage(image.src, where));
            break;
          case "youtube":
            if (block.poster) checkImage(block.poster.src, where);
            if (!/^[\w-]{11}$/.test(block.id)) errors.push(`${at(where)}: "${block.id}" is not a video id`);
            break;
          case "appCard":
            if (!getProject(block.project)) errors.push(`${at(where)}: no project "${block.project}"`);
            break;
          case "table":
            block.rows.forEach((row, r) => {
              if (row.length !== block.head.length) {
                errors.push(`${at(where)}: row ${r + 1} has ${row.length} cells for ${block.head.length} columns`);
              }
            });
            break;
          case "code": {
            const lines = block.code.split("\n").length;
            const outside = block.highlight?.filter((line) => line < 1 || line > lines) ?? [];
            if (outside.length) errors.push(`${at(where)}: no line ${outside.join(", ")} in ${lines} lines`);
            break;
          }
        }
      });
    }
  }

  if (errors.length) throw new Error(`Invalid blog content:\n- ${errors.join("\n- ")}`);
}
