import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getPost, readingMinutes, series, sortedPosts } from "@/lib/content/blog";
import { profile } from "@/lib/content/site";
import { formatPostDate } from "@/components/blog/post-meta";

/**
 * Each post's share card, drawn at build time in the site's palette: the
 * title, the series part if any, the byline, the date and the domain. A post
 * with a cover is shared with its cover instead (see the page's metadata);
 * its card is still drawn, and listed in its `BlogPosting` images.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    sortedPosts.map((post) => ({ locale, slug: post.slug[locale] })),
  );
}

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Moïse Soro · Blog";

const BG = "#141416";
const FG = "#f4f4f5";
const MUTED = "#a1a1aa";
const ACCENT = "#e9b44c";
const LINE = "#2a2a2e";

/** Long titles step down so the longest still fit in four lines. */
function titleSize(title: string): number {
  if (title.length <= 50) return 72;
  if (title.length <= 80) return 62;
  if (title.length <= 110) return 52;
  return 44;
}

export default async function PostOpengraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(locale, slug);
  if (!post) notFound();

  const dict = getDictionary(locale);
  const title = post.title[locale];
  const part = post.series
    ? dict.blog.series.partOf
        .replace("{part}", String(post.series.part))
        .replace("{total}", String(post.series.total))
    : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          padding: "64px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 40, height: 3, background: ACCENT }} />
            <div style={{ color: MUTED, fontSize: 22, letterSpacing: 4, textTransform: "uppercase" }}>
              {`${dict.nav.blog} · ${profile.shortName}`}
            </div>
          </div>
          {part && (
            <div
              style={{
                display: "flex",
                color: ACCENT,
                fontSize: 20,
                letterSpacing: 3,
                textTransform: "uppercase",
                border: `1px solid ${ACCENT}55`,
                borderRadius: 999,
                padding: "8px 18px",
              }}
            >
              {part}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {post.series && (
            <div style={{ color: ACCENT, fontSize: 26, letterSpacing: -0.3 }}>
              {series[post.series.id].title[locale]}
            </div>
          )}
          <div
            style={{
              color: FG,
              fontSize: titleSize(title),
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${LINE}`,
            paddingTop: 26,
            color: MUTED,
            fontSize: 24,
          }}
        >
          <span>
            {`${formatPostDate(post.published, locale)} · ${dict.blog.readingTime.replace(
              "{minutes}",
              String(readingMinutes(post.body[locale])),
            )}`}
          </span>
          <span style={{ color: FG }}>{new URL(profile.brandUrl).host}</span>
        </div>
      </div>
    ),
    size,
  );
}
