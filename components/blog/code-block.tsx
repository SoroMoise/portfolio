import { createHighlighter, createJavaScriptRegexEngine, type Highlighter } from "shiki";
import { codeLanguages, type CodeLanguage } from "@/lib/content/blog";
import type { Dictionary } from "@/lib/i18n";
import { CopyButton } from "./copy-button";

/**
 * One highlighter for the whole build, with the JavaScript regex engine so no
 * WebAssembly has to be bundled. It runs on the server only: the page ships
 * the coloured HTML, not Shiki.
 */
let highlighter: Promise<Highlighter> | undefined;

function getHighlighter(): Promise<Highlighter> {
  highlighter ??= createHighlighter({
    themes: ["github-light-default", "github-dark-default"],
    langs: codeLanguages.filter((lang) => lang !== "text"),
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

/**
 * A code block coloured at build time. Each token carries both themes as CSS
 * variables (`--shiki-light`, `--shiki-dark`) and `globals.css` picks one from
 * the `.dark` class next-themes sets, so switching theme needs no script.
 */
export async function CodeBlock({
  code,
  language,
  filename,
  highlight = [],
  dict,
}: {
  code: string;
  language: CodeLanguage;
  filename?: string;
  highlight?: number[];
  dict: Dictionary;
}) {
  const marked = new Set(highlight);
  const html = (await getHighlighter()).codeToHtml(code.replace(/\n$/, ""), {
    lang: language,
    themes: { light: "github-light-default", dark: "github-dark-default" },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          this.addClassToHast(node, "scrollbar-fine overflow-x-auto py-4 font-mono text-sm leading-relaxed");
          node.properties["data-language"] = language;
        },
        line(node, line) {
          if (marked.has(line)) this.addClassToHast(node, "highlighted");
        },
      },
    ],
  });
  const label = filename ?? (language === "text" ? undefined : language);

  return (
    <figure className="relative overflow-hidden rounded-lg border border-line bg-surface">
      {label ? (
        <figcaption className="flex h-11 items-center border-b border-line bg-bg-subtle pl-4 pr-28 font-mono text-xs text-fg-muted">
          <span className="truncate">{label}</span>
        </figcaption>
      ) : (
        <div aria-hidden="true" className="h-11 border-b border-line bg-bg-subtle" />
      )}
      <div className="absolute right-2 top-0 flex h-11 items-center">
        <CopyButton
          label={dict.blog.copyCode}
          ariaLabel={dict.blog.copyCodeLabel}
          copied={dict.blog.codeCopied}
          selected={dict.blog.codeSelected}
          failed={dict.blog.codeCopyFailed}
        />
      </div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
