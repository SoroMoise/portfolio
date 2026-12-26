import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { href, postHref, projectHref } from "@/lib/i18n/routes";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  postSocialImage,
} from "@/lib/seo";
import {
  getPost,
  nextPost,
  outline,
  postPaths,
  seriesNav,
  sortedPosts,
} from "@/lib/content/blog";
import { getProject } from "@/lib/content/projects";
import { profile, socials } from "@/lib/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { TechTag } from "@/components/ui/badge";
import { socialIcon } from "@/components/ui/icons";
import { AppIcon } from "@/components/ui/project-media";
import { PostBody } from "@/components/blog/post-body";
import { PostFeedback } from "@/components/blog/post-feedback";
import { PostMeta, formatPostDate } from "@/components/blog/post-meta";
import { SeriesNav, partOf } from "@/components/blog/series-nav";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    sortedPosts.map((post) => ({ locale, slug: post.slug[locale] })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const post = getPost(locale, slug);
  if (!post) return {};

  const metadata = pageMetadata({
    locale,
    path: postPaths(post),
    title: post.title[locale],
    description: post.description[locale],
    // Set here, it takes over from the opengraph-image files of this segment
    // and of the locale's: a post with a cover is shared with its cover.
    image: postSocialImage(locale, post),
    article: { publishedTime: post.published, modifiedTime: post.updated, tags: post.tags },
    feed: { url: `/${locale}/blog/rss.xml`, title: getDictionary(locale).blog.feedTitle },
  });

  return post.draft ? { ...metadata, robots: { index: false, follow: false } } : metadata;
}

/** Sections a reader can jump to; below three, a table of contents is noise. */
const MIN_OUTLINE = 3;

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();

  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const post = getPost(locale, slug);
  if (!post) notFound();

  const body = post.body[locale];
  const sections = outline(body);
  const faq = post.faq?.[locale] ?? [];
  const project = post.project ? getProject(post.project) : undefined;
  const next = nextPost(post);
  const inSeries = seriesNav(post);
  const profileLinks = socials.filter((s) => s.sameAs && s.primary);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.blog, path: "/blog" },
          { name: post.title[locale], path: `/blog/${slug}` },
        ])}
      />
      <JsonLd data={blogPostingJsonLd({ locale, post, project })} />
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}

      <Section as="article" labelledBy="post-title" className="pt-12 sm:pt-16">
        <Container width="narrow">
          <Link
            href={href(locale, "blog")}
            className="group inline-flex items-center gap-2 font-mono text-micro uppercase text-fg-subtle transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {dict.blog.backToBlog}
          </Link>

          <header className="mt-10 flex flex-col gap-6">
            <PostMeta post={post} locale={locale} dict={dict} byline />
            {inSeries && (
              <a
                href="#post-series"
                className="-mb-2 self-start font-mono text-micro uppercase text-accent underline decoration-accent-line underline-offset-4 transition-colors hover:decoration-accent"
              >
                {partOf(inSeries, dict)} · {inSeries.title[locale]}
              </a>
            )}
            <h1 id="post-title" className="font-display text-title text-balance text-fg">
              {post.title[locale]}
            </h1>
            <p className="text-lead text-fg-muted">{post.description[locale]}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label={dict.blog.tagsLabel}>
              {post.tags.map((tag) => (
                <li key={tag}>
                  <TechTag>{tag}</TechTag>
                </li>
              ))}
            </ul>
          </header>

          {post.cover && (
            <Image
              src={post.cover.src}
              alt={post.cover.alt[locale]}
              width={post.cover.width}
              height={post.cover.height}
              sizes="(min-width: 1280px) 72rem, (min-width: 1024px) 60rem, 100vw"
              preload
              className="mt-10 block h-auto w-full max-w-none rounded-lg border border-line lg:-mx-8 lg:w-[calc(100%+4rem)] xl:-mx-16 xl:w-[calc(100%+8rem)]"
            />
          )}

          <section
            aria-labelledby="post-key-points"
            className="mt-10 rounded-lg border border-accent-line bg-accent-soft/40 p-6 sm:p-8"
          >
            <h2 id="post-key-points" className="font-mono text-micro uppercase text-accent">
              {dict.blog.keyPoints}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {post.keyPoints[locale].map((point) => (
                <li key={point} className="flex gap-3 text-fg">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {sections.length >= MIN_OUTLINE && (
            <nav aria-labelledby="post-contents" className="mt-10 border-l border-line pl-5">
              <h2 id="post-contents" className="font-mono text-micro uppercase text-fg-subtle">
                {dict.blog.contents}
              </h2>
              <ol className="mt-3 flex flex-col gap-2 text-sm">
                {sections.map((section, index) => (
                  <li key={section.id} className="flex gap-3">
                    <span className="font-mono text-micro leading-5 text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${section.id}`}
                      className="text-fg-muted transition-colors hover:text-accent"
                    >
                      {section.text}
                    </a>
                  </li>
                ))}
                {faq.length > 0 && (
                  <li className="flex gap-3">
                    <span className="font-mono text-micro leading-5 text-accent">
                      {String(sections.length + 1).padStart(2, "0")}
                    </span>
                    <a href="#faq" className="text-fg-muted transition-colors hover:text-accent">
                      {dict.blog.faqTitle}
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          )}

          <div className="mt-12 border-t border-line pt-10">
            <PostBody blocks={body} locale={locale} dict={dict} />
          </div>

          {faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-14 border-t border-line pt-10">
              <h2 id="faq" className="scroll-mt-24 font-display text-heading text-fg">
                {dict.blog.faqTitle}
              </h2>
              <div className="mt-6 flex flex-col divide-y divide-line">
                {faq.map((item) => (
                  <div key={item.question} className="flex flex-col gap-2 py-5">
                    <h3 className="font-display text-subheading text-fg">{item.question}</h3>
                    <p className="leading-relaxed text-fg-muted">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {inSeries && (
            <SeriesNav nav={inSeries} post={post} locale={locale} dict={dict} className="mt-14" />
          )}

          {post.updated && (
            <p className="mt-10 font-mono text-micro uppercase text-fg-subtle">
              {dict.blog.updatedOn}{" "}
              <time dateTime={post.updated}>{formatPostDate(post.updated, locale)}</time>
            </p>
          )}

          <PostFeedback post={post} locale={locale} dict={dict} className="mt-14" />

          {project && (
            <aside
              aria-labelledby="post-project"
              className="mt-6 rounded-lg border border-line bg-surface/50 p-6"
            >
              <h2 id="post-project" className="font-mono text-micro uppercase text-fg-subtle">
                {dict.blog.relatedProject}
              </h2>
              <Link
                href={projectHref(locale, project.slug)}
                className="group mt-4 flex items-center gap-4"
              >
                <AppIcon project={project} size={56} className="size-14 shrink-0" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-display text-subheading text-fg transition-colors group-hover:text-accent">
                    {project.name}
                  </span>
                  <span className="text-sm text-fg-muted">{project.tagline[locale]}</span>
                </span>
                <ArrowRight
                  className="size-5 shrink-0 text-fg-subtle transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            </aside>
          )}

          <aside
            aria-labelledby="post-author"
            className="mt-6 flex flex-col gap-5 rounded-lg border border-line p-6 sm:flex-row sm:items-start"
          >
            {profile.portrait.available && (
              <Image
                src={profile.portrait.avatar}
                alt=""
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full border border-line object-cover"
              />
            )}
            <div className="flex flex-col gap-3">
              <h2 id="post-author" className="flex flex-col gap-1">
                <span className="font-mono text-micro uppercase text-fg-subtle">
                  {dict.blog.authorTitle}
                </span>
                <span className="font-display text-subheading text-fg">{profile.shortName}</span>
              </h2>
              <p className="text-sm leading-relaxed text-fg-muted">{dict.blog.authorBio}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={href(locale, "about")}
                  rel="author"
                  className="group mr-2 inline-flex items-center gap-1.5 text-sm text-fg transition-colors hover:text-accent"
                >
                  {dict.blog.authorCta}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {profileLinks.map((social) => {
                  const Icon = socialIcon(social.id);
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="inline-flex size-8 items-center justify-center rounded-md border border-line text-fg-muted transition-colors hover:border-accent-line hover:text-accent"
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">
                        {social.label} ({dict.common.externalLink})
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="mt-14 flex flex-col gap-5 border-t border-line pt-10">
            <h2 className="font-display text-heading text-fg">{dict.blog.ctaTitle}</h2>
            <p className="text-fg-muted">{dict.blog.ctaBody}</p>
            <div>
              <ButtonLink href={href(locale, "contact")}>
                {dict.common.getInTouch}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      {next && (
        <Section bordered tone="subtle" className="py-12">
          <Container width="narrow">
            <Link href={postHref(locale, next.slug[locale])} className="group flex flex-col gap-3">
              <span className="font-mono text-micro uppercase text-fg-subtle">
                {dict.blog.nextPost}
              </span>
              <span className="flex items-start justify-between gap-4 font-display text-subheading text-fg transition-colors group-hover:text-accent sm:text-heading">
                {next.title[locale]}
                <ArrowRight
                  className="mt-1.5 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Container>
        </Section>
      )}
    </>
  );
}
