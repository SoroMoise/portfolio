# Blog posts, one folder per post

## Why

`lib/content/blog.ts` held every post, in both languages, with the block types,
the inline parser and the build checks: 1361 lines for four posts. Posts are
written by an AI from the author's brief, so writing comfort does not matter;
what matters is that a new post is a small, isolated change, that mistakes
fail the build instead of shipping, and that the layout still holds at 100
posts.

## Goals and non-goals

- One folder per post, one file per language, so adding or fixing a post
  touches only its own files.
- Keep the typed blocks and every build check, and add checks for the new
  layout (unlisted folder, id that is not the folder name, slugs with no post,
  FAQ in one language only).
- No change for the rest of the site: `@/lib/content/blog` exports the same
  names, `Post` keeps its shape, and the generated pages are the same.
- Not a goal: a faster site for visitors. The site is a static export, so the
  storage format does not change what is served.
- Not a goal: loading a post's body only on its own page. The list and the
  home page show each post's reading time, which needs every body, so the
  registry imports all posts. With a static export this costs nothing at
  runtime.

## Approaches

- **TypeScript, one folder per post (chosen).** Keeps type checking while the
  post is written and the build checks, no new dependency.
- JSON per post validated with zod: content separate from code, but errors
  only show at build time and multiline code blocks need escaping. Worth it
  only if content leaves the repository.
- Markdown or MDX: its gain is writing comfort for a person, which does not
  apply; it would mean rewriting the block renderer and the checks.

## Layout

```
lib/content/blog/
  posts/<id>/index.ts   definePost(details, { fr, en })
  posts/<id>/fr.ts      PostContent: title, description, keyPoints, body, faq?
  posts/<id>/en.ts
  posts/index.ts        sources, in list order
  slugs.ts              moved from lib/content/blog-slugs.ts (client-safe)
  series.ts, types.ts, inline.ts, validate.ts, define.ts
  index.ts              queries and re-exports, runs validate(sources)
```

`definePost` gathers the per-language files back into the `Post` shape the
pages already use. The cover's `alt` stays in `index.ts` as `{ fr, en }`,
next to the cover file it describes.

## Migration

The four posts were split by a script that evaluated the old `sources` array
and printed each part back as TypeScript, then checked deep-equal against the
old data. The generated HTML, RSS, sitemap and `llms.txt` were compared with
a build of `main`.
