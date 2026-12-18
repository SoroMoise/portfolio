import type { MetadataRoute } from "next";
import { locales, localeTags, defaultLocale } from "@/lib/i18n/config";
import { allPaths } from "@/lib/i18n/routes";
import { projects } from "@/lib/content/projects";
import { postPaths, sortedPosts } from "@/lib/content/blog";
import { SITE_URL } from "@/lib/content/site";
import { pathFor, type PagePath } from "@/lib/seo";

export const dynamic = "force-static";

function entry(
  path: PagePath,
  options: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority" | "lastModified">,
): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}/${defaultLocale}${pathFor(path, defaultLocale)}`,
    ...options,
    alternates: {
      languages: Object.fromEntries(
        locales.map((locale) => [localeTags[locale], `${SITE_URL}/${locale}${pathFor(path, locale)}`]),
      ),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...allPaths(), ...projects.map((p) => `/work/${p.slug}`)].map((path) =>
    entry(path, {
      changeFrequency: path === "" || path === "/blog" ? "monthly" : "yearly",
      priority: path === "" ? 1 : path === "/work" ? 0.9 : 0.7,
    }),
  );

  const posts = sortedPosts.map((post) =>
    entry(postPaths(post), {
      changeFrequency: "yearly",
      priority: 0.6,
      lastModified: post.updated ?? post.published,
    }),
  );

  return [...pages, ...posts];
}
