import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CircleX,
  Globe,
  GraduationCap,
  Lightbulb,
  Play,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { projectHref } from "@/lib/i18n/routes";
import {
  parseInline,
  type CalloutVariant,
  type InlinePart,
  type PostBlock,
  type PostImage,
} from "@/lib/content/blog";
import { getProject } from "@/lib/content/projects";
import { ExternalButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GooglePlayIcon } from "@/components/ui/icons";
import { AppIcon } from "@/components/ui/project-media";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";
import { ImageLightbox } from "./image-lightbox";

const linkClass =
  "text-fg underline decoration-accent-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

function InlineParts({ parts }: { parts: InlinePart[] }) {
  return parts.map((part, index) => {
    switch (part.kind) {
      case "code":
        return (
          <code
            key={index}
            className="rounded-sm border border-line bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-fg"
          >
            {part.value}
          </code>
        );
      case "strong":
        return (
          <strong key={index} className="font-semibold text-fg">
            <InlineParts parts={part.children} />
          </strong>
        );
      case "em":
        return (
          <em key={index}>
            <InlineParts parts={part.children} />
          </em>
        );
      case "link":
        return part.href.startsWith("/") ? (
          <Link key={index} href={part.href} className={linkClass}>
            <InlineParts parts={part.children} />
          </Link>
        ) : (
          <a key={index} href={part.href} className={linkClass}>
            <InlineParts parts={part.children} />
          </a>
        );
      default:
        return part.value;
    }
  });
}

function Inline({ text }: { text: string }) {
  return <InlineParts parts={parseInline(text)} />;
}

/** From `lg` up, a wide block reaches past the text column on both sides. */
const wideClass = "lg:-mx-8 xl:-mx-16";

function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <figcaption className="text-sm leading-relaxed text-fg-subtle">
      <Inline text={text} />
    </figcaption>
  );
}

/**
 * An image that opens at full size over the article. `next/image` lazy-loads
 * it, and its `width` and `height` reserve the space before it arrives.
 */
function ImageLink({
  image,
  sizes,
  openLabel,
  closeLabel,
  className,
}: {
  image: PostImage;
  sizes: string;
  openLabel: string;
  closeLabel: string;
  className?: string;
}) {
  return (
    <ImageLightbox
      image={{ src: image.src, alt: image.alt, width: image.width, height: image.height }}
      closeLabel={closeLabel}
      className={cn("relative block overflow-hidden rounded-lg border border-line bg-surface", className)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading="lazy"
        className="block h-auto w-full"
      />
      <span className="sr-only"> ({openLabel})</span>
    </ImageLightbox>
  );
}

const galleryColumns = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" } as const;

/**
 * Callouts tell their kind by an icon and a word, never by colour alone. Each
 * tone's text is checked for contrast on its own tinted background.
 */
const callouts: Record<CalloutVariant, { icon: LucideIcon; box: string; tone: string }> = {
  tip: { icon: Lightbulb, box: "border-positive/40 bg-positive/5", tone: "text-positive" },
  warning: { icon: TriangleAlert, box: "border-accent-line bg-accent/5", tone: "text-accent" },
  mistake: { icon: CircleX, box: "border-critical/40 bg-critical/5", tone: "text-critical" },
  lesson: { icon: GraduationCap, box: "border-info/40 bg-info/5", tone: "text-info" },
};

const statColumns = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" } as const;

function AppCard({ slug, locale, dict }: { slug: string; locale: Locale; dict: Dictionary }) {
  const project = getProject(slug);
  // `validate` in lib/content/blog/validate.ts has already failed the build on an unknown slug.
  if (!project) return null;
  const website = project.links.website?.[locale];

  return (
    <div className="flex flex-col gap-5 rounded-lg border border-line bg-surface/60 p-5 sm:flex-row sm:items-center sm:p-6">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <AppIcon project={project} size={64} className="size-14 sm:size-16" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-mono text-micro uppercase text-fg-subtle">{project.category[locale]}</p>
          <p className="font-display text-subheading text-fg">
            <Link
              href={projectHref(locale, project.slug)}
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              {project.name}
              <span className="sr-only"> ({dict.blog.caseStudy})</span>
              <ArrowRight
                className="size-4 text-fg-subtle transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </p>
          <p className="text-sm leading-relaxed text-fg-muted">{project.tagline[locale]}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 sm:flex-col sm:items-stretch">
        {project.links.googlePlay ? (
          <ExternalButtonLink
            href={project.links.googlePlay}
            variant="primary"
            size="sm"
            newTabLabel={dict.common.externalLink}
          >
            <GooglePlayIcon className="size-4" />
            {dict.common.getOnGooglePlay}
          </ExternalButtonLink>
        ) : (
          project.status === "testing" && <Badge tone="accent">{dict.common.closedTesting}</Badge>
        )}
        {website && (
          <ExternalButtonLink
            href={website}
            variant="secondary"
            size="sm"
            newTabLabel={dict.common.externalLink}
          >
            <Globe className="size-4" aria-hidden="true" />
            {dict.common.visitWebsite}
          </ExternalButtonLink>
        )}
      </div>
    </div>
  );
}

/**
 * A static stand-in for a YouTube video: its thumbnail and a link to it. No
 * iframe, so no YouTube script or cookie unless the reader goes there.
 */
function YouTubeFacade({
  block,
  dict,
}: {
  block: Extract<PostBlock, { type: "youtube" }>;
  dict: Dictionary;
}) {
  const url = `https://www.youtube.com/watch?v=${block.id}${block.start ? `&t=${block.start}s` : ""}`;
  const poster = block.poster ?? {
    src: `https://i.ytimg.com/vi/${block.id}/hqdefault.jpg`,
    width: 480,
    height: 360,
  };

  return (
    <figure className="flex flex-col gap-3">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-video overflow-hidden rounded-lg border border-line bg-surface-strong"
      >
        <Image
          src={poster.src}
          alt=""
          width={poster.width}
          height={poster.height}
          sizes="(min-width: 768px) 56rem, 100vw"
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out-expo motion-safe:group-hover:scale-[1.02]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-fg shadow-float transition-transform duration-200 motion-safe:group-hover:scale-105"
        >
          <Play className="size-6 translate-x-0.5 fill-current" />
        </span>
        <span className="sr-only">
          {dict.blog.watchOnYouTube.replace("{title}", block.title)} ({dict.common.externalLink})
        </span>
      </a>
      <figcaption className="flex items-center gap-2 text-sm text-fg-subtle">
        <span className="font-mono text-micro uppercase">YouTube</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
        <span>{block.title}</span>
      </figcaption>
    </figure>
  );
}

function Block({
  block,
  index,
  locale,
  dict,
}: {
  block: PostBlock;
  index: number;
  locale: Locale;
  dict: Dictionary;
}): ReactNode {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="mt-6 scroll-mt-24 font-display text-heading text-fg">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="mt-2 font-display text-subheading text-fg">{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={
            block.ordered
              ? "flex list-decimal flex-col gap-3 pl-6 marker:font-mono marker:text-sm marker:text-accent"
              : "flex flex-col gap-3"
          }
        >
          {block.items.map((item, i) =>
            block.ordered ? (
              <li key={i} className="pl-1">
                <Inline text={item} />
              </li>
            ) : (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                <span>
                  <Inline text={item} />
                </span>
              </li>
            ),
          )}
        </List>
      );
    }
    case "quote":
      return (
        <blockquote className="border-l-2 border-accent pl-5 font-display text-subheading italic text-fg">
          <Inline text={block.text} />
        </blockquote>
      );
    case "code":
      return (
        <CodeBlock
          code={block.code}
          language={block.language}
          filename={block.filename}
          highlight={block.highlight}
          dict={dict}
        />
      );
    case "image":
      return (
        <figure className={cn("my-2 flex flex-col gap-3", block.wide && wideClass)}>
          <ImageLink
            image={block}
            sizes={block.wide ? "(min-width: 1280px) 72rem, (min-width: 1024px) 60rem, 100vw" : "(min-width: 768px) 56rem, 100vw"}
            openLabel={dict.blog.openImage}
            closeLabel={dict.blog.closeImage}
          />
          <Caption text={block.caption} />
        </figure>
      );
    case "gallery":
      return (
        <figure className={cn("my-2 flex flex-col gap-3", block.wide && wideClass)}>
          <ul
            className={cn(
              "scrollbar-fine -mx-gutter flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-gutter pb-3",
              "sm:mx-0 sm:grid sm:items-start sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0",
              galleryColumns[block.images.length],
            )}
          >
            {block.images.map((image) => (
              <li key={image.src} className="w-[62%] shrink-0 snap-center sm:w-auto">
                <ImageLink
                  image={image}
                  sizes={`(min-width: 640px) ${Math.round(100 / block.images.length)}vw, 62vw`}
                  openLabel={dict.blog.openImage}
                  closeLabel={dict.blog.closeImage}
                />
              </li>
            ))}
          </ul>
          <Caption text={block.caption} />
        </figure>
      );
    case "callout": {
      const { icon: Icon, box, tone } = callouts[block.variant];
      return (
        <div role="note" className={cn("rounded-lg border p-5 sm:p-6", box)}>
          <p className={cn("flex items-center gap-2 font-mono text-micro font-medium uppercase", tone)}>
            <Icon className="size-4" aria-hidden="true" />
            {dict.blog.callout[block.variant]}
          </p>
          <p className="mt-3 font-display text-subheading text-fg">{block.title}</p>
          <p className="mt-2 text-base leading-relaxed text-fg-muted">
            <Inline text={block.text} />
          </p>
        </div>
      );
    }
    case "table": {
      const captionId = `table-${index}`;
      return (
        <figure className="my-2 flex flex-col gap-3">
          <div
            role="region"
            tabIndex={0}
            {...(block.caption
              ? { "aria-labelledby": captionId }
              : { "aria-label": dict.blog.tableLabel })}
            className="scrollbar-fine overflow-x-auto rounded-lg border border-line"
          >
            <table className="w-full border-collapse text-left text-sm leading-relaxed">
              <thead className="bg-bg-subtle">
                <tr>
                  {block.head.map((cell, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="border-b border-line px-4 py-3 font-mono text-micro font-medium uppercase text-fg-muted"
                    >
                      <Inline text={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {block.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
                      <td
                        key={c}
                        className={cn("min-w-36 px-4 py-3 align-top", c === 0 ? "text-fg" : "text-fg-muted")}
                      >
                        <Inline text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption id={captionId} className="text-sm leading-relaxed text-fg-subtle">
              <Inline text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    }
    case "stats":
      return (
        <dl
          className={cn(
            "my-2 grid gap-px overflow-hidden rounded-lg border border-line bg-line",
            statColumns[block.items.length],
          )}
        >
          {block.items.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end gap-1.5 bg-bg p-4 sm:p-5">
              <dt className="text-sm leading-snug text-fg-muted">
                <Inline text={item.label} />
              </dt>
              <dd className="font-display text-heading text-accent">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "appCard":
      return <AppCard slug={block.project} locale={locale} dict={dict} />;
    case "youtube":
      return <YouTubeFacade block={block} dict={dict} />;
    case "divider":
      return (
        // Three accent dots, drawn by the background of a plain <hr>.
        <hr className="mx-auto my-6 h-1.5 w-18 border-0 bg-[radial-gradient(circle,var(--ds-accent)_2.5px,transparent_3px)] bg-size-[1.5rem_100%] bg-repeat-x opacity-70" />
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

/**
 * The post body, styled block by block rather than through a typography
 * plugin: a closed set of typed blocks does not justify a dependency.
 */
export function PostBody({
  blocks,
  locale,
  dict,
}: {
  blocks: PostBlock[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="flex flex-col gap-6 text-[1.0625rem] leading-[1.75] text-fg-muted">
      {blocks.map((block, index) => (
        <Block key={index} block={block} index={index} locale={locale} dict={dict} />
      ))}
    </div>
  );
}
