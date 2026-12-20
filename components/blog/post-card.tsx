import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { postHref } from "@/lib/i18n/routes";
import type { Post } from "@/lib/content/blog";
import { TechTag } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PostMeta } from "./post-meta";

/**
 * One post as a link. `row` is the blog list: a wide line with the tags and a
 * "read" cue on the right. `card` is the compact tile of the home page and of
 * a case study. The whole surface is clickable through the title's stretched
 * link, so there is one link per post for keyboards and screen readers.
 */
export function PostCard({
  post,
  locale,
  dict,
  layout = "row",
  headingLevel = 3,
}: {
  post: Post;
  locale: Locale;
  dict: Dictionary;
  layout?: "row" | "card";
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const row = layout === "row";
  const cover = row ? post.cover : undefined;

  return (
    <article
      className={cn(
        "group relative h-full",
        row
          ? cn(
              "grid gap-4 py-10 sm:gap-x-12",
              cover
                ? "sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[15rem_minmax(0,1fr)_auto] lg:gap-x-12"
                : "sm:grid-cols-[minmax(0,1fr)_auto]",
            )
          : "flex flex-col gap-4 rounded-lg border border-line bg-bg p-6 transition-colors hover:border-accent-line sm:p-8",
      )}
    >
      {cover && (
        // Decorative here: the title next to it is the link and says what the post is.
        <Image
          src={cover.src}
          alt=""
          width={cover.width}
          height={cover.height}
          sizes="(min-width: 1024px) 15rem, (min-width: 640px) 13rem, 100vw"
          className="aspect-[1200/630] h-auto w-full rounded-md border border-line object-cover sm:row-span-2 lg:row-span-1"
        />
      )}
      <div className="flex flex-1 flex-col gap-4">
        <PostMeta post={post} locale={locale} dict={dict} />
        <Heading
          className={cn(
            "font-display text-fg transition-colors group-hover:text-accent",
            row ? "text-heading" : "text-subheading",
          )}
        >
          <Link href={postHref(locale, post.slug[locale])} className="after:absolute after:inset-0">
            {post.title[locale]}
          </Link>
        </Heading>
        <p className={cn("text-fg-muted", row ? "max-w-2xl" : "text-sm leading-relaxed")}>
          {post.description[locale]}
        </p>
        {row && (
          <ul className="flex flex-wrap gap-1.5" aria-label={dict.blog.tagsLabel}>
            {post.tags.map((tag) => (
              <li key={tag}>
                <TechTag>{tag}</TechTag>
              </li>
            ))}
          </ul>
        )}
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "flex items-center gap-2 text-sm text-fg-muted transition-colors group-hover:text-accent",
          row ? cn("self-end", cover && "sm:col-start-2 lg:col-start-3") : "mt-auto pt-2",
        )}
      >
        {dict.blog.readMore}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
