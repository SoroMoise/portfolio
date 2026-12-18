import { isLocale, locales, localeTags } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { sortedPosts } from "@/lib/content/blog";
import { SITE_URL, profile } from "@/lib/content/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rfc822(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

/** One RSS 2.0 feed per language, written to `out/<locale>/blog/rss.xml` at build time. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const blogUrl = `${SITE_URL}/${locale}/blog`;

  const items = sortedPosts
    .map((post) => {
      const url = `${blogUrl}/${post.slug[locale]}`;
      return [
        "    <item>",
        `      <title>${escape(post.title[locale])}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(post.published)}</pubDate>`,
        `      <description>${escape([post.description[locale], ...post.keyPoints[locale]].join(" "))}</description>`,
        `      <author>${profile.email} (${escape(profile.name)})</author>`,
        ...post.tags.map((tag) => `      <category>${escape(tag)}</category>`),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const latest = sortedPosts[0];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escape(dict.blog.feedTitle)}</title>`,
    `    <link>${blogUrl}</link>`,
    `    <description>${escape(dict.meta.blog.description)}</description>`,
    `    <language>${localeTags[locale].toLowerCase()}</language>`,
    `    <managingEditor>${profile.email} (${escape(profile.name)})</managingEditor>`,
    `    <atom:link href="${blogUrl}/rss.xml" rel="self" type="application/rss+xml"/>`,
    ...(latest ? [`    <lastBuildDate>${rfc822(latest.updated ?? latest.published)}</lastBuildDate>`] : []),
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
