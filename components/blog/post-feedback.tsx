import { Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import type { Post } from "@/lib/content/blog";
import { profile } from "@/lib/content/site";
import { postUrl } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink, ExternalButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** `mailto:` wants CRLF line breaks (RFC 6068), where `wa.me` takes a plain LF. */
function mailtoUrl(email: string, subject: string, body: string): string {
  const encodedBody = encodeURIComponent(body.replace(/\n/g, "\r\n"));
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;
}

/**
 * Invites readers to answer a post in private, on WhatsApp or by email, with
 * the post's title and link already in the message. It stands in for a comment
 * section: nothing to store or moderate, and no script on the page.
 */
export function PostFeedback({
  post,
  locale,
  dict,
  className,
}: {
  post: Post;
  locale: Locale;
  dict: Dictionary;
  className?: string;
}) {
  const strings = dict.blog.feedback;
  // Replacer functions, because a `$` in a title is special in a replacement string.
  const fill = (template: string) =>
    template
      .replace("{title}", () => post.title[locale])
      .replace("{url}", () => postUrl(locale, post));
  const message = fill(strings.message);

  return (
    <aside
      aria-labelledby="post-feedback"
      className={cn("rounded-lg border border-line bg-surface/50 p-6 sm:p-8", className)}
    >
      <h2 id="post-feedback" className="font-display text-subheading text-balance text-fg">
        {strings.title}
      </h2>
      <p className="mt-3 text-fg-muted">{strings.body}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ExternalButtonLink
          href={whatsappUrl(profile.phoneE164, message)}
          newTabLabel={dict.common.externalLink}
        >
          <WhatsAppIcon className="size-4" />
          {strings.whatsapp}
        </ExternalButtonLink>
        <ButtonLink
          href={mailtoUrl(profile.email, fill(strings.emailSubject), message)}
          variant="secondary"
        >
          <Mail className="size-4" aria-hidden="true" />
          {strings.email}
        </ButtonLink>
      </div>
    </aside>
  );
}
