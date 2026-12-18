import Link from "next/link";
import { parseInline, type PostBlock } from "@/lib/content/blog";

const linkClass =
  "text-fg underline decoration-accent-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

function Inline({ text }: { text: string }) {
  return parseInline(text).map((part, index) => {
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
      case "link":
        return part.href.startsWith("/") ? (
          <Link key={index} href={part.href} className={linkClass}>
            {part.value}
          </Link>
        ) : (
          <a key={index} href={part.href} className={linkClass}>
            {part.value}
          </a>
        );
      default:
        return part.value;
    }
  });
}

/**
 * The post body, styled block by block rather than through a typography
 * plugin: six kinds of block do not justify a dependency.
 */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="flex flex-col gap-6 text-[1.0625rem] leading-[1.75] text-fg-muted">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                id={block.id}
                className="mt-6 scroll-mt-24 font-display text-heading text-fg"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={index} className="mt-2 font-display text-subheading text-fg">
                {block.text}
              </h3>
            );
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List
                key={index}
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
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                      />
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
              <blockquote
                key={index}
                className="border-l-2 border-accent pl-5 font-display text-subheading italic text-fg"
              >
                <Inline text={block.text} />
              </blockquote>
            );
          case "code":
            return (
              <pre
                key={index}
                data-language={block.language}
                className="scrollbar-fine overflow-x-auto rounded-lg border border-line bg-bg-subtle p-5 font-mono text-sm leading-relaxed text-fg"
              >
                <code>{block.code}</code>
              </pre>
            );
          default:
            return (
              <p key={index}>
                <Inline text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
