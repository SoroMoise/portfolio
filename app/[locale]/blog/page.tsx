import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { resolveLocale } from "@/lib/page-params";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { blogJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { sortedPosts } from "@/lib/content/blog";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/blog/post-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return pageMetadata({
    locale,
    path: "/blog",
    title: dict.meta.blog.title,
    description: dict.meta.blog.description,
    image: `/${locale}/opengraph-image`,
    feed: { url: `/${locale}/blog/rss.xml`, title: dict.blog.feedTitle },
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.blog, path: "/blog" },
        ])}
      />
      <JsonLd data={blogJsonLd(locale, sortedPosts)} />

      <Section labelledBy="blog-title">
        <Container width="default">
          <SectionHeader
            id="blog-title"
            level={1}
            eyebrow={dict.blog.eyebrow}
            title={dict.blog.title}
            lead={dict.blog.lead}
            action={
              <a
                href={`/${locale}/blog/rss.xml`}
                className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-accent-line hover:text-fg"
              >
                <Rss className="size-4" aria-hidden="true" />
                {dict.blog.rss}
              </a>
            }
          />

          <h2 className="sr-only">{dict.blog.listLabel}</h2>

          {sortedPosts.length === 0 ? (
            <p className="mt-14 border-t border-line pt-10 text-fg-muted">{dict.blog.empty}</p>
          ) : (
            <ol className="mt-14 flex flex-col border-t border-line">
              {sortedPosts.map((post) => (
                <li key={post.id} className="border-b border-line">
                  <Reveal>
                    <PostCard post={post} locale={locale} dict={dict} />
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </Section>
    </>
  );
}
