import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { postHref } from "@/lib/i18n/routes";
import type { Post, SeriesNav as SeriesNavData } from "@/lib/content/blog";
import { cn } from "@/lib/utils";

export function partOf(nav: Pick<SeriesNavData, "part" | "total">, dict: Dictionary): string {
  return dict.blog.series.partOf
    .replace("{part}", String(nav.part))
    .replace("{total}", String(nav.total));
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Where a post sits in its series: "Part 2 of 7", the parts published so far,
 * the next one still to come, and links to the previous and next parts.
 */
export function SeriesNav({
  nav,
  post,
  locale,
  dict,
  className,
}: {
  nav: SeriesNavData;
  post: Post;
  locale: Locale;
  dict: Dictionary;
  className?: string;
}) {
  const published = new Set(nav.parts.map((p) => p.series!.part));
  // The published parts, plus the first one still to come, in reading order.
  const upcoming = Array.from({ length: nav.total }, (_, i) => i + 1).find((n) => !published.has(n));
  const rows: Array<{ part: number; post?: Post }> = [
    ...nav.parts.map((p) => ({ part: p.series!.part, post: p })),
    ...(upcoming === undefined ? [] : [{ part: upcoming }]),
  ].sort((a, b) => a.part - b.part);

  return (
    <nav
      aria-labelledby="post-series"
      className={cn("rounded-lg border border-line bg-surface/50 p-6 sm:p-8", className)}
    >
      <p className="font-mono text-micro uppercase text-fg-subtle">{dict.blog.series.label}</p>
      <h2 id="post-series" className="mt-2 scroll-mt-24 font-display text-subheading text-fg">
        {nav.title[locale]}
      </h2>
      <p className="mt-2 font-mono text-micro uppercase text-accent">{partOf(nav, dict)}</p>

      <div aria-hidden="true" className="mt-4 flex gap-1">
        {Array.from({ length: nav.total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full",
              i + 1 === nav.part ? "bg-accent" : published.has(i + 1) ? "bg-line-strong" : "bg-line",
            )}
          />
        ))}
      </div>

      <h3 className="sr-only">{dict.blog.series.published}</h3>
      <ol className="mt-5 flex flex-col gap-2.5 text-sm">
        {rows.map((row) =>
          row.post ? (
            <li key={row.part} className="flex gap-3">
              <span className="font-mono text-micro leading-5 text-accent">{pad(row.part)}</span>
              {row.post.id === post.id ? (
                <span aria-current="page" className="font-medium text-fg">
                  {row.post.title[locale]}
                  <span className="sr-only"> ({dict.blog.series.current})</span>
                </span>
              ) : (
                <Link
                  href={postHref(locale, row.post.slug[locale])}
                  className="text-fg-muted transition-colors hover:text-accent"
                >
                  {row.post.title[locale]}
                </Link>
              )}
            </li>
          ) : (
            <li key={row.part} className="flex gap-3 text-fg-subtle">
              <span className="font-mono text-micro leading-5">{pad(row.part)}</span>
              <span>{dict.blog.series.upcoming.replace("{part}", String(row.part))}</span>
            </li>
          ),
        )}
      </ol>

      {(nav.previous || nav.next) && (
        <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
          {nav.previous && (
            <Link
              href={postHref(locale, nav.previous.slug[locale])}
              className="group flex flex-col gap-1.5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-micro uppercase text-fg-subtle transition-colors group-hover:text-accent">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                {dict.blog.series.previous}
              </span>
              <span className="text-fg transition-colors group-hover:text-accent">
                {nav.previous.title[locale]}
              </span>
            </Link>
          )}
          {nav.next && (
            <Link
              href={postHref(locale, nav.next.slug[locale])}
              className="group flex flex-col gap-1.5 sm:col-start-2 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-micro uppercase text-fg-subtle transition-colors group-hover:text-accent">
                {dict.blog.series.next}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-fg transition-colors group-hover:text-accent">
                {nav.next.title[locale]}
              </span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
