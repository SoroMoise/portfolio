# SORO Colotcholoman Moïse · Portfolio

Bilingual (FR/EN) portfolio for a full-stack developer in Abidjan. Dark-first
editorial design, fully statically prerendered, no client-side data fetching.

**Live:** https://codeurdivoire.com

---

## Stack

| Concern      | Choice                                                    |
| ------------ | --------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Turbopack), React 19               |
| Language     | TypeScript, `strict`                                       |
| Styling      | Tailwind CSS v4 with an OKLCH token system                 |
| Theming      | `next-themes`, class strategy, light/dark/system           |
| Icons        | `lucide-react` + two hand-drawn brand marks                |
| Validation   | `zod`, one schema shared by the browser and the Worker     |
| Mail         | Cloudflare Email Sending, from the Worker (see below)      |
| Analytics    | Cloudflare Web Analytics (dashboard, no script in the repo) |

No animation library. Motion is CSS: a load-time entrance for above-the-fold
content and a scroll-driven `animation-timeline: view()` reveal for the rest.

---

## Architecture

```
app/
  layout.tsx                  pass-through root (no <html>; the locale layout owns it)
  globals.css                 design tokens, base layer, custom utilities
  not-found.tsx               root 404, renders its own document
  robots.ts  sitemap.ts  manifest.ts     must stay at the app root
  llms.txt/route.ts           /llms.txt, a Markdown map of the site for answer engines
  [locale]/
    layout.tsx                <html lang>, fonts, providers, header, footer
    page.tsx                  home
    about/  stack/  work/  work/[slug]/  experience/  contact/
    blog/  blog/[slug]/  blog/rss.xml/   list, posts and their share cards, RSS feeds
    page-not-found/page.tsx   localized 404 the Worker serves for unknown paths
    not-found.tsx  error.tsx  opengraph-image.tsx
worker/index.ts               Cloudflare Worker: /api/contact, locale redirect, 404s
wrangler.jsonc                Worker, static assets, Email Sending binding
lib/
  i18n/       config, routes, fr + en dictionaries
  content/    site, projects, experience, stack, blog: the single source of truth
  seo.ts      metadata, hreflang, JSON-LD builders
components/
  ui/         primitives (layout, button, badge, reveal, artwork, icons)
  layout/     header, footer, theme toggle, locale switcher
  sections/   hero, home sections, project card, contact form
  blog/       post card, post meta, post body renderer, Shiki code block,
              copy button (client), series navigation, reader feedback
```

### Notes on a few decisions

**The locale redirect is the Worker's.** A static export has no proxy, so
`worker/index.ts` negotiates the locale from the `NEXT_LOCALE` cookie (written
by the language switcher and by the redirect itself) then `Accept-Language`
(q-values respected), and replaces (rather than prefixes) a leading segment
that looks like an unsupported language tag, so `/de/work` lands on `/fr/work`
instead of `/fr/de/work`.
`next dev` does not run the Worker, so `next.config.ts` adds the same redirect
for `/` alone, under `next dev` only.

**Every route is static.** `generateStaticParams` on the locale segment plus
`dynamicParams = false` prerenders all 51 routes, including one OG image per
locale and per blog post per locale, one detail page per project and per blog
post per locale, the two RSS feeds and `/llms.txt`. Nothing reads a dynamic
API, so nothing silently opts out of prerendering.

**Content lives in `lib/content/`.** Copy is `Localized<T>` (`{ fr, en }`),
next to the fact it describes, so adding a project or changing a job title is a
single edit in one file. `lib/i18n/dictionaries/fr.ts` is the reference shape;
`en.ts` is typed against it, so a missing translation is a compile error.

**Client components take narrow props.** Everything a client component receives
is serialised into the RSC payload of every page that renders it. The header
gets four strings, not the dictionary.

**The reveal animation never touches opacity.** A scroll-linked animation holds
its start state until the viewport reaches the element, possibly forever, for
print, a crawler, or a full-page screenshot. Fading text there is a permanent
contrast reduction, so the reveal only translates.

---

## Getting started

```bash
pnpm install
cp .env.example .env.local     # then fill in the values you need
pnpm dev                      # http://localhost:3000 → redirects to /fr or /en
```

```bash
pnpm build      # production build
pnpm start      # serve the build
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
```

### Environment variables

| Variable               | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Build time: override the canonical origin (defaults to the live domain) |
| `CONTACT_FROM`         | Worker variable: sender address, on the verified sending domain (defaults to `portfolio@mail.codeurdivoire.com`) |
| `CONTACT_EMAIL`        | Worker variable: where enquiries land (defaults to the address in `lib/content/site.ts`) |

### Contact form delivery

The site is a static export, so the form posts to the Worker (`worker/index.ts`,
`/api/contact`), which validates with the same `zod` schema as the browser,
rate-limits per IP (3 messages per 10 minutes and per isolate), drops the
honeypot silently and sends through **Cloudflare Email Sending**, the `EMAIL`
`send_email` binding of `wrangler.jsonc` (`lib/mail.ts`): from
`portfolio@mail.codeurdivoire.com` to your inbox, with the visitor in `Reply-To`. No
mailbox password and no API key: the binding is the credential. Workers Paid
includes 3,000 emails a month.

Sending is onboarded on the `mail.codeurdivoire.com` subdomain (Cloudflare
dashboard, Email Service › Email Sending), never on `codeurdivoire.com` itself:
onboarding writes a `p=reject` DMARC record on the domain it is given, with no
way to skip it, and on the apex that would bounce the mail you send as
`contact@codeurdivoire.com` from Gmail. On the subdomain its MX, SPF, DKIM and
DMARC records all live under `mail.`, and the apex keeps OVH's MX records and
its own `p=none` DMARC.

Without the binding, or when a send fails, the endpoint returns 502 and the
form shows an error, on purpose: a form that silently drops messages is worse
than one that admits it is broken.

**WhatsApp is the exception.** The contact form also renders a secondary
"continue on WhatsApp" action whose `href` is recomposed from the live field
values (`lib/whatsapp.ts`). It is a plain `wa.me` URL, so it needs no backend
and no configuration, and it keeps working when mail delivery is broken.

---

## Editing the content

| To change…                    | Edit                                        |
| ----------------------------- | ------------------------------------------- |
| Name, email, socials, CV path | `lib/content/site.ts`                       |
| Projects and case studies     | `lib/content/projects.ts`                   |
| Roles and education           | `lib/content/experience.ts`                 |
| Technologies and principles   | `lib/content/stack.ts`                      |
| Blog posts                    | `lib/content/blog/posts/<id>/` + `lib/content/blog/slugs.ts` |
| Any UI string                 | `lib/i18n/dictionaries/{fr,en}.ts`          |
| Colours, type scale, spacing  | the token blocks at the top of `app/globals.css` |

**Replacing the profile photo.** Drop a roughly square image (≥ 800×800) in
`public/` and point `profile.portrait.src` at it in `lib/content/site.ts`.
Setting `available` to `false` falls back to the monogram.

**Project icons and screenshots.** Each project has a folder in
`public/projects/<slug>/` holding `icon.webp` (256 px) and its store
screenshots as `fr-1.webp`, `en-1.webp`… (720×1280, one set per language, so
the French pages show the French captions). `media(slug, count)` in
`lib/content/projects.ts` builds the paths. The cards stage the first three of
the visitor's language on a backdrop drawn in the site's own palette
(`project-stage` in `app/globals.css`); the case study shows the whole set.
Tarifo's six images are composed from the app's design screens in its own
repository rather than taken from its store listing.

**Linking an app's own landing page.** Set `links.website` on that project in
`lib/content/projects.ts`. One line, nothing else. The secondary button on the
case study, the "Website" badge on the card and the `sameAs` of the app's
structured data all appear from it, and disappear again if it is removed.
It is localized (`{ fr, en }`) because each app site serves French under `/fr`.
`links.github` behaves the same way for a project that is open source.

**A project in closed testing.** Set `status: "testing"` and leave
`links.googlePlay` out until the listing is public: the card and the case study
show an "In closed testing" badge instead, and the home page and the hero count
only `live` projects. Flip it to `"live"` and add the store link on release.

**Writing a blog post.** Each post is a folder in `lib/content/blog/posts/`,
named after its id:

```
lib/content/blog/
  posts/<id>/index.ts   what the post is, whatever the language (PostDetails)
  posts/<id>/fr.ts      what it says in French (PostContent)
  posts/<id>/en.ts      what it says in English (PostContent)
  posts/index.ts        the list of posts, one import per folder
  slugs.ts              each post's URL slug per language
  series.ts             the series and their titles
  types.ts              the blocks and the shape of a post
  inline.ts             the inline marks, word count and reading time
  validate.ts           the checks run at build time
  index.ts              what the rest of the site imports (`@/lib/content/blog`)
```

To add one:

1. Add its slug for each language to `publishedSlugs` in
   `lib/content/blog/slugs.ts` (or `draftSlugs`, for a draft).
2. Create `posts/<id>/index.ts` with its details (`published`, `tags`, and
   optionally `updated`, `project`, `cover`, `series`, `draft`), and
   `posts/<id>/fr.ts` and `en.ts` with its text: `title`, `description` (the
   excerpt and meta description), `keyPoints`, `body` and optionally `faq`.
3. Import it in `posts/index.ts` and add it to `sources`.

Everything else follows from that: the list, the page, its share card,
hreflang between the two slugs, the language switcher, the sitemap, both RSS
feeds, `/llms.txt`, the home page's "Latest posts" and, with `project` set, a
"On the blog" card on that case study.

The slugs live apart from the posts because the language switcher, a client
component, needs them: importing the posts there would ship every article in
the client bundle.

```ts
// posts/first-year/index.ts
import { definePost } from "../../define";
import en from "./en";
import fr from "./fr";

export default definePost(
  {
    id: "first-year",
    published: "2027-01-12",
    tags: ["React Native", "Google Play"],
    series: { id: "mobile-apps-year-one", part: 1, total: 7 },
    cover: {
      src: "/blog/first-year/cover.jpg", width: 1200, height: 630,
      alt: { fr: "Sept icônes d'applications…", en: "Seven app icons…" },
    },
  },
  { fr, en },
);

// posts/first-year/fr.ts (en.ts has the same shape)
import type { PostContent } from "../../types";

const content: PostContent = {
  title: "…",
  description: "…",
  keyPoints: ["…"],
  body: [/* blocks */],
};

export default content;
```

The body is a list of typed blocks, written once per language. Inline text
(paragraphs, list items, quotes, captions, callouts, table cells, stat labels)
understands `` `code` ``, `**bold**`, `*italic*` and `[label](/fr/...)` links,
and bold or italic or a link label can hold the others; nothing more, so no
Markdown parser ships. An asterisk only opens a mark against a word: `5 * 3`
stays text.

| Block | Example |
| --- | --- |
| `p` | `{ type: "p", text: "Le téléphone fait **le travail**." }` |
| `h2`, `h3` | `{ type: "h2", id: "pourquoi", text: "Pourquoi" }` (the `id` is the anchor and feeds the table of contents) |
| `list` | `{ type: "list", ordered: true, items: ["Publier.", "Mesurer."] }` |
| `quote` | `{ type: "quote", text: "Une app qu'on garde est une app qui *répond*." }` |
| `image` | `{ type: "image", src: "/blog/first-year/installs.webp", alt: "…", width: 1200, height: 800, caption: "…", wide: true }` |
| `gallery` | `{ type: "gallery", images: [shot1, shot2, shot3], caption: "…" }` (2 to 4 images, each `{ src, alt, width, height }`) |
| `code` | `{ type: "code", language: "kotlin", filename: "Blocker.kt", highlight: [3, 4], code: "…" }` |
| `callout` | `{ type: "callout", variant: "lesson", title: "…", text: "…" }` (`tip`, `warning`, `mistake`, `lesson`) |
| `table` | `{ type: "table", head: ["App", "Installs"], rows: [["Tarifo", "801"]], caption: "…" }` |
| `stats` | `{ type: "stats", items: [{ value: "801", label: "installations" }, { value: "7", label: "apps" }] }` (2 to 4) |
| `appCard` | `{ type: "appCard", project: "tarifo" }` (a slug from `projects.ts`) |
| `youtube` | `{ type: "youtube", id: "aqz-KE-bpKQ", title: "…", start: 42 }` |
| `divider` | `{ type: "divider" }` |

How they render:

- **`image`** files go in `public/blog/<post-id>/`, sized and compressed first:
  images are served as they are, so `width` and `height` must be the file's
  real size. `alt` is required by the type. The image is lazy-loaded and
  opens at full size over the article, in a native `<dialog>`
  (`components/blog/image-lightbox.tsx`). `wide` reaches past the text column
  from `lg` up.
- **`gallery`** sets its images side by side from `sm` up and turns into a
  horizontal, snapping strip on phones: made for portrait screenshots.
- **`code`** is coloured at build time by Shiki, on the server: each token
  carries its light and dark colour as CSS variables and the `.dark` class of
  next-themes picks one. `highlight` lists lines from 1. The "Copy" button is
  the only client component of the body. A new `language` must first be added
  to `codeLanguages` in `lib/content/blog/types.ts`.
- **`callout`** shows its kind with an icon and a word, not colour alone.
- **`table`** scrolls sideways on phones, in a focusable region.
- **`appCard`** reads the icon, name, tagline, Google Play link and website of
  the app from `projects.ts`, so it never drifts from the case study.
- **`youtube`** is a static façade: the thumbnail (YouTube's own, or a local
  `poster`) and a link to the video. No iframe, no YouTube script.

Post-level options:

- **`cover`** shows at the top of the post and on its row in the list, and is
  the image the post is shared with (`og:image`, `twitter:image` and the first
  `image` of `BlogPosting`). Make it 1200 × 630 and a **JPEG or PNG**: the type
  refuses WebP, because LinkedIn does not reliably show a WebP preview.
- **Without a cover**, `app/[locale]/blog/[slug]/opengraph-image.tsx` draws a
  1200 × 630 card at build time in the site's palette, with the title, the
  series part, the date and reading time.
- **`series`** (`{ id, part, total }`, with `id` a key of `series` in
  `lib/content/blog/series.ts`, whose localized titles live there) adds "Part 2 of 7" above the
  title and, after the body, the published parts in order, the next one to
  come, and links to the previous and next parts.
- **`draft: true`** shows the post under `pnpm dev` only (with a "Draft" badge
  and `noindex`). `next build` leaves it out of its page, the list, the
  sitemap, the RSS feeds, `/llms.txt` and the home page; its slugs stay in
  `draftSlugs`, which no production bundle includes. To publish, remove
  `draft` and move the slugs to `publishedSlugs`. Its images in `public/` are
  still deployed, unlinked: keep a post's images out of the repository until
  it is ready if that matters. `blocks-preview` is a draft that uses every
  block, to check their rendering in both themes; leave it a draft.

When the module loads, `lib/content/blog/validate.ts` checks what the types
cannot and fails the build with a list of mistakes: a folder in `posts/` that
is not listed in `posts/index.ts` or whose `id` is not its name, slugs with no
post, a FAQ in one language only, an image that is not in `public/blog/<post-id>/`
or does not exist, an unknown app in `appCard` or `project`, a duplicate or
reserved `h2` id, a table row with the wrong number of cells, a highlighted
line past the end of the code, a series part out of range or taken twice, and
a published post whose slugs are still in `draftSlugs`.

What each post carries for search and answer engines (GEO):

- `keyPoints`, shown in a box above the body. Write each one as a sentence that
  stands alone, so it can be quoted without its paragraph.
- `faq`, rendered as visible questions and answers and emitted as `FAQPage`.
- A table of contents from the `h2` blocks (from three sections up), a byline
  and an author box linking to the About page with `rel="author"`.
- `BlogPosting` JSON-LD with the full author, the app the post is `about`, the
  word count, reading time, the other language's version, its images (cover
  and share card) and its series; `Blog` JSON-LD on the list; `og:type`
  `article` with its dates and tags, and an `og:image` of its own.

**Adding a language.** Add the code to `lib/i18n/config.ts`, create the
dictionary next to `fr.ts` and type it as `Dictionary`, then add the language's
strings to every `Localized<T>` in `lib/content/`. TypeScript will list them.

---

## Quality gates

Verified on the current build:

- `next build`: 51/51 routes prerendered static
- `eslint` and `tsc --noEmit`: clean
- `axe-core`: zero violations across 10 pages × light and dark
- Canonical, hreflang (incl. `x-default`, and per-language slugs for blog
  posts), per-locale and per-post OG images, JSON-LD (`Person`, `WebSite`, `BreadcrumbList`,
  `SoftwareApplication`, `Blog`, `BlogPosting`, `FAQPage`), RSS, `/llms.txt`
- Security headers: `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`
- Home page: ~26 KB gzipped HTML; no dictionary text in any client chunk

---

## Deployment

A **static export** (`output: "export"`, written to `out/`) served by
**Cloudflare Workers** static assets and deployed by **Workers Builds** (moved
from Vercel in November 2026). Pages, the Open Graph images, the sitemap, the
CV and the project images are files, served free and unmetered; images are
unoptimized (`images.unoptimized`), so keep them sized before adding them.

`worker/index.ts` runs only for `/api/contact` and for paths no file answers:
a path without a locale (`/`, `/about`) redirects with a 307 to the visitor's
language (the `NEXT_LOCALE` cookie the language switcher sets, then
`Accept-Language`, then French), and anything else gets the localized 404
(`/<locale>/page-not-found`, noindex) with a 404 status. `public/_headers`
carries the security headers.

`public/_redirects` holds the short links given in social posts (`/l/<name>`,
302 to the article). Static assets apply them before the Worker runs, so they
never get a locale prefix, and each link's clicks can be counted on its own
path in the zone's HTTP traffic analytics.

Workers Builds settings: root directory `/`, build command `pnpm build`
(Workers Builds installs the dependencies itself, with the pnpm that
`packageManager` pins: its default pnpm 9 rejects this workspace file), deploy command
`pnpm run deploy`, non-production branch deploy command
`npx wrangler@4 versions upload`, build variable `NODE_VERSION=22`. Domain:
`codeurdivoire.com` (and `www`, redirected to it), Custom Domains of the
`portfolio` Worker.
