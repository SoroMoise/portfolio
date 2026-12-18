import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/fr";
import { translatePostSlug } from "@/lib/content/blog-slugs";

export const routeKeys = [
  "home",
  "about",
  "stack",
  "work",
  "experience",
  "blog",
  "contact",
  "privacy",
] as const;

export type RouteKey = (typeof routeKeys)[number];

const segments: Record<RouteKey, string> = {
  home: "",
  about: "/about",
  stack: "/stack",
  work: "/work",
  experience: "/experience",
  blog: "/blog",
  contact: "/contact",
  privacy: "/privacy",
};

export function href(locale: Locale, key: RouteKey): string {
  return `/${locale}${segments[key]}`;
}

export function projectHref(locale: Locale, slug: string): string {
  return `/${locale}/work/${slug}`;
}

export function postHref(locale: Locale, slug: string): string {
  return `/${locale}/blog/${slug}`;
}

/**
 * The current page in another language. Blog posts have a slug per language,
 * so `/fr/blog/<slug-fr>` becomes `/en/blog/<slug-en>`; every other path keeps
 * its segments and only swaps the locale.
 */
export function swapLocale(pathname: string, next: Locale): string {
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
  const post = rest.match(/^\/blog\/([^/]+)\/?$/);
  if (post) {
    const slug = translatePostSlug(post[1], next);
    if (slug) return `/${next}/blog/${slug}`;
  }
  return `/${next}${rest}`;
}

export type NavItem = { key: RouteKey; label: string; href: string };

export function navItems(locale: Locale, nav: Dictionary["nav"]): NavItem[] {
  return (["about", "stack", "work", "experience", "blog", "contact"] as const).map((key) => ({
    key,
    label: nav[key],
    href: href(locale, key),
  }));
}

export function allPaths(): string[] {
  return routeKeys.map((key) => segments[key]);
}
