import type { MetadataRoute } from "next";
import { locales, localeTags, defaultLocale, type Locale } from "@/lib/i18n/config";
import { allPaths } from "@/lib/i18n/routes";
import { projects } from "@/lib/content/projects";
import { postPaths, sortedPosts } from "@/lib/content/blog";
import { SITE_URL } from "@/lib/content/site";
import { pathFor, type PagePath } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * One entry per language: Google wants each version of a page in its own
 * `<url>`, with every version, itself included, among its alternates.
 */
function entries(
  path: PagePath,
  options: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority" | "lastModified">,
): MetadataRoute.Sitemap {
  const urlFor = (locale: Locale) => `${SITE_URL}/${locale}${pathFor(path, locale)}`;
  const languages = {
    ...Object.fromEntries(locales.map((locale) => [localeTags[locale], urlFor(locale)])),
    "x-default": urlFor(defaultLocale),
  };
  return locales.map((locale) => ({ url: urlFor(locale), ...options, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...allPaths(), ...projects.map((p) => `/work/${p.slug}`)].flatMap((path) =>
    entries(path, {
      changeFrequency: path === "" || path === "/blog" ? "monthly" : "yearly",
      priority: path === "" ? 1 : path === "/work" ? 0.9 : 0.7,
    }),
  );

  const posts = sortedPosts.flatMap((post) =>
    entries(postPaths(post), {
      changeFrequency: "yearly",
      priority: 0.6,
      lastModified: post.updated ?? post.published,
    }),
  );

  return [...pages, ...posts];
}
