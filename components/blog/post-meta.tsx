import Link from "next/link";
import { localeTags, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/i18n/routes";
import { readingMinutes, type Post } from "@/lib/content/blog";
import { profile } from "@/lib/content/site";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function formatPostDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function Dot() {
  return <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />;
}

/** Date and reading time on one mono line, plus the byline on a post's own page. */
export function PostMeta({
  post,
  locale,
  dict,
  byline = false,
  className,
}: {
  post: Post;
  locale: Locale;
  dict: Dictionary;
  byline?: boolean;
  className?: string;
}) {
  const minutes = readingMinutes(post.body[locale]);

  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-micro uppercase text-fg-subtle",
        className,
      )}
    >
      {byline && (
        <>
          <span>
            {dict.blog.byline}{" "}
            <Link
              href={href(locale, "about")}
              rel="author"
              className="text-fg transition-colors hover:text-accent"
            >
              {profile.shortName}
            </Link>
          </span>
          <Dot />
        </>
      )}
      <time dateTime={post.published}>{formatPostDate(post.published, locale)}</time>
      <Dot />
      <span>{dict.blog.readingTime.replace("{minutes}", String(minutes))}</span>
      {post.draft && (
        <Badge tone="accent" className="ml-1">
          {dict.blog.draft}
        </Badge>
      )}
    </p>
  );
}
