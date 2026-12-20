import { locales, type Locale, type Localized } from "@/lib/i18n/config";
import type { FaqItem, PostContent, PostDetails, PostSource } from "./types";

/**
 * Gathers a post's details and its text in each language into one post.
 * Every locale must be given, so a missing translation fails the type check;
 * a FAQ given in some languages only fails the build.
 */
export function definePost(details: PostDetails, content: Record<Locale, PostContent>): PostSource {
  const each = <T>(read: (text: PostContent) => T): Localized<T> =>
    Object.fromEntries(locales.map((locale) => [locale, read(content[locale])])) as Localized<T>;

  const withFaq = locales.filter((locale) => content[locale].faq);
  if (withFaq.length && withFaq.length !== locales.length) {
    throw new Error(`Invalid blog content:\n- ${details.id}: a FAQ in ${withFaq.join(", ")} only`);
  }

  return {
    ...details,
    title: each((text) => text.title),
    description: each((text) => text.description),
    keyPoints: each((text) => text.keyPoints),
    body: each((text) => text.body),
    ...(withFaq.length > 0 && { faq: each((text) => text.faq as FaqItem[]) }),
  };
}
