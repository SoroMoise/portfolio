import { getDictionary } from "@/lib/i18n";
import { href, postHref, projectHref } from "@/lib/i18n/routes";
import { sortedPosts } from "@/lib/content/blog";
import { projects } from "@/lib/content/projects";
import { roles } from "@/lib/content/experience";
import { SITE_URL, googlePlayDeveloperUrl, profile, sameAs } from "@/lib/content/site";

export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

/**
 * `/llms.txt`: a plain Markdown map of the site for language models and answer
 * engines (https://llmstxt.org). Built from the same content files as the
 * pages, so it cannot drift from them. Lives at the app root, like robots.ts.
 */
export function GET() {
  const en = getDictionary("en");
  const current = roles[0];

  const lines = [
    `# ${profile.name} (${profile.shortName})`,
    "",
    `> ${en.meta.home.description}`,
    "",
    `${profile.shortName} is a ${profile.role.en.toLowerCase()} based in ${profile.location.city}, ${profile.location.country.en}. ${current.position.en} at ${current.company} since ${current.start}, he builds banking web applications end to end, from architecture to deployment. Under the name ${profile.brand}, he publishes ${projects.filter((p) => p.status === "live").length} Android apps on Google Play, all built to work on the device, with no account and no server.`,
    "",
    "The site is bilingual: every page exists in French under `/fr` and in English under `/en`.",
    "",
    "## Pages",
    "",
    `- [About](${url(href("en", "about"))}): background, education, how he works ([français](${url(href("fr", "about"))}))`,
    `- [Work](${url(href("en", "work"))}): published apps and confidential client work ([français](${url(href("fr", "work"))}))`,
    `- [Experience](${url(href("en", "experience"))}): roles and education ([français](${url(href("fr", "experience"))}))`,
    `- [Stack](${url(href("en", "stack"))}): what he does with each technology ([français](${url(href("fr", "stack"))}))`,
    `- [Blog](${url(href("en", "blog"))}): technical posts ([français](${url(href("fr", "blog"))}))`,
    `- [Contact](${url(href("en", "contact"))}): ${profile.email} ([français](${url(href("fr", "contact"))}))`,
    "",
    "## Apps",
    "",
    ...projects.map((p) => {
      const links = [
        `[case study](${url(projectHref("en", p.slug))})`,
        p.links.googlePlay && `[Google Play](${p.links.googlePlay})`,
        p.links.website && `[website](${p.links.website.en})`,
      ].filter(Boolean);
      return `- **${p.name}** (${p.category.en}): ${p.tagline.en} ${links.join(", ")}`;
    }),
    "",
    "## Blog",
    "",
    ...sortedPosts.flatMap((post) => [
      `- [${post.title.en}](${url(postHref("en", post.slug.en))}) (${post.published}; [français](${url(postHref("fr", post.slug.fr))})): ${post.description.en}`,
      ...post.keyPoints.en.map((point) => `  - ${point}`),
    ]),
    "",
    "## Elsewhere",
    "",
    `- [Google Play developer page](${googlePlayDeveloperUrl})`,
    ...sameAs.filter((link) => link !== googlePlayDeveloperUrl && link !== profile.brandUrl).map((link) => `- ${link}`),
    `- [CV, English](${url(profile.resume.href.en)}), [CV, français](${url(profile.resume.href.fr)})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
