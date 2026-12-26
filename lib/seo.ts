import type { Metadata } from "next";
import {
  defaultLocale,
  locales,
  localeTags,
  openGraphLocales,
  type Locale,
  type Localized,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { profile, sameAs, SITE_URL } from "@/lib/content/site";
import { readingMinutes, series, wordCount, type Post } from "@/lib/content/blog";
import type { Project } from "@/lib/content/projects";

/** A path shared by every language, or one per language (a blog post's slug). */
export type PagePath = string | Localized<string>;

export function pathFor(path: PagePath, locale: Locale): string {
  return typeof path === "string" ? path : path[locale];
}

export function alternates(locale: Locale, path: PagePath): Metadata["alternates"] {
  return {
    canonical: `${SITE_URL}/${locale}${pathFor(path, locale)}`,
    languages: {
      ...Object.fromEntries(
        locales.map((l) => [localeTags[l], `${SITE_URL}/${l}${pathFor(path, l)}`]),
      ),
      "x-default": `${SITE_URL}/${defaultLocale}${pathFor(path, defaultLocale)}`,
    },
  };
}

/** An Open Graph image other than the 1200 × 630 card a route draws for itself. */
export type SocialImage = { url: string; width: number; height: number; alt: string };

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  article,
  feed,
}: {
  locale: Locale;
  path: PagePath;
  title: string;
  description: string;
  /** A path to a generated 1200 × 630 card, or an image with its own size and alt text. */
  image?: string | SocialImage;
  /** Turns the Open Graph object into an `article` with its dates and tags. */
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
  /** An RSS feed to advertise with `<link rel="alternate">`. */
  feed?: { url: string; title: string };
}): Metadata {
  const url = `${SITE_URL}/${locale}${pathFor(path, locale)}`;
  const dict = getDictionary(locale);
  const social: SocialImage | undefined =
    typeof image === "string" ? { url: image, width: 1200, height: 630, alt: title } : image;

  return {
    title,
    description,
    alternates: {
      ...alternates(locale, path),
      ...(feed ? { types: { "application/rss+xml": [{ url: feed.url, title: feed.title }] } } : {}),
    },
    openGraph: {
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: [`${SITE_URL}/${locale}/about`],
            tags: article.tags,
          }
        : { type: "website" }),
      url,
      title,
      description,
      siteName: dict.meta.defaultTitle,
      locale: openGraphLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => openGraphLocales[l]),
      ...(social ? { images: [social] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(social ? { images: [{ url: social.url, alt: social.alt }] } : {}),
    },
  };
}

export function personJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: profile.shortName,
        jobTitle: profile.role[locale],
        description: dict.meta.home.description,
        email: `mailto:${profile.email}`,
        telephone: profile.phoneE164,
        url: `${SITE_URL}/${locale}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location.city,
          addressCountry: profile.location.countryCode,
        },
        worksFor: {
          "@type": "Organization",
          name: profile.company.name,
          url: profile.company.url,
        },
        knowsLanguage: profile.languages.map((l) => l.name[locale]),
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/${locale}`,
        name: dict.meta.defaultTitle,
        description: dict.meta.home.description,
        inLanguage: localeTags[locale],
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}

export function breadcrumbJsonLd(
  locale: Locale,
  trail: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${item.path}`,
    })),
  };
}

export function softwareAppJsonLd({
  locale,
  name,
  description,
  url,
  downloadUrl,
  sameAs,
}: {
  locale: Locale;
  name: string;
  description: string;
  url: string;
  downloadUrl?: string;
  sameAs?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    ...(downloadUrl ? { downloadUrl, installUrl: downloadUrl } : {}),
    ...(sameAs ? { sameAs } : {}),
    applicationCategory: "MobileApplication",
    operatingSystem: "Android",
    inLanguage: localeTags[locale],
    author: { "@id": `${SITE_URL}/#person` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

/**
 * The author as a full node, not only an `@id`: a crawler or an answer engine
 * that reads one post in isolation still learns who wrote it and where else
 * that person is found.
 */
function authorNode(locale: Locale) {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: profile.role[locale],
    url: `${SITE_URL}/${locale}/about`,
    image: `${SITE_URL}${profile.portrait.src}`,
    worksFor: { "@type": "Organization", name: profile.company.name, url: profile.company.url },
    sameAs,
  };
}

export function postUrl(locale: Locale, post: Post): string {
  return `${SITE_URL}/${locale}/blog/${post.slug[locale]}`;
}

/** The card `blog/[slug]/opengraph-image.tsx` draws for a post, title on the site's backdrop. */
export function postCardPath(locale: Locale, post: Post): string {
  return `/${locale}/blog/${post.slug[locale]}/opengraph-image`;
}

/** What a post shows when it is shared: its cover if it has one, its drawn card otherwise. */
export function postSocialImage(locale: Locale, post: Post): SocialImage {
  return post.cover
    ? {
        url: post.cover.src,
        width: post.cover.width,
        height: post.cover.height,
        alt: post.cover.alt[locale],
      }
    : { url: postCardPath(locale, post), width: 1200, height: 630, alt: post.title[locale] };
}

export function blogPostingJsonLd({
  locale,
  post,
  project,
}: {
  locale: Locale;
  post: Post;
  project?: Project;
}) {
  const url = postUrl(locale, post);
  const body = post.body[locale];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title[locale],
    description: post.description[locale],
    abstract: post.keyPoints[locale].join(" "),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    inLanguage: localeTags[locale],
    keywords: post.tags.join(", "),
    articleSection: getDictionary(locale).nav.blog,
    wordCount: wordCount(body),
    timeRequired: `PT${readingMinutes(body)}M`,
    // The cover first when there is one, then the drawn card: both are 1200 wide.
    image: [
      ...(post.cover
        ? [
            {
              "@type": "ImageObject",
              url: `${SITE_URL}${post.cover.src}`,
              width: post.cover.width,
              height: post.cover.height,
              caption: post.cover.alt[locale],
            },
          ]
        : []),
      {
        "@type": "ImageObject",
        url: `${SITE_URL}${postCardPath(locale, post)}`,
        width: 1200,
        height: 630,
      },
    ],
    author: authorNode(locale),
    publisher: { "@id": `${SITE_URL}/#person` },
    isPartOf: [
      { "@type": "Blog", "@id": `${SITE_URL}/${locale}/blog#blog` },
      ...(post.series
        ? [{ "@type": "CreativeWorkSeries", name: series[post.series.id].title[locale] }]
        : []),
    ],
    ...(post.series ? { position: post.series.part } : {}),
    ...(project
      ? {
          about: {
            "@type": "SoftwareApplication",
            name: project.name,
            applicationCategory: "MobileApplication",
            operatingSystem: "Android",
            url: `${SITE_URL}/${locale}/work/${project.slug}`,
            ...(project.links.googlePlay ? { downloadUrl: project.links.googlePlay } : {}),
            ...(project.links.website ? { sameAs: project.links.website[locale] } : {}),
          },
        }
      : {}),
    workTranslation: locales
      .filter((l) => l !== locale)
      .map((l) => ({ "@type": "BlogPosting", "@id": `${postUrl(l, post)}#post`, inLanguage: localeTags[l] })),
  };
}

export function faqJsonLd(faq: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function blogJsonLd(locale: Locale, posts: Post[]) {
  const dict = getDictionary(locale);
  const url = `${SITE_URL}/${locale}/blog`;

  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: dict.blog.feedTitle,
    description: dict.meta.blog.description,
    inLanguage: localeTags[locale],
    author: authorNode(locale),
    publisher: { "@id": `${SITE_URL}/#person` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${postUrl(locale, post)}#post`,
      headline: post.title[locale],
      description: post.description[locale],
      url: postUrl(locale, post),
      datePublished: post.published,
      dateModified: post.updated ?? post.published,
    })),
  };
}
