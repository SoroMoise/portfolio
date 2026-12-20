import type { PostBlock } from "./types";

/**
 * Code first, so nothing inside backticks is read as a mark; then links, bold
 * (`**`) and italic (`*`), which step over whole code spans so a `*` inside
 * one does not end them. An asterisk only opens or closes a mark against a
 * word, so `5 * 3` stays text. Bold may hold a whole italic span and italic a
 * whole bold one (`**bold with *italic***`); there is no escape for a literal
 * asterisk set against a word.
 */
const MARKS =
  /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*(?=\S)((?:`[^`]+`|[^*`]|\*(?=[^\s*])(?:`[^`]+`|[^*`])+?(?<=\S)\*)+?)(?<=\S)\*\*|\*(?=[^\s*])((?:`[^`]+`|[^*`]|\*\*(?=\S)(?:`[^`]+`|[^*`])+?(?<=\S)\*\*)+?)(?<=\S)\*(?!\*)/g;

export type InlinePart =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string }
  | { kind: "strong"; children: InlinePart[] }
  | { kind: "em"; children: InlinePart[] }
  | { kind: "link"; href: string; children: InlinePart[] };

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;

  for (const match of text.matchAll(MARKS)) {
    const start = match.index ?? 0;
    if (start > last) parts.push({ kind: "text", value: text.slice(last, start) });
    const [, code, label, href, strong, em] = match;
    if (code !== undefined) parts.push({ kind: "code", value: code });
    else if (label !== undefined) parts.push({ kind: "link", href, children: parseInline(label) });
    else if (strong !== undefined) parts.push({ kind: "strong", children: parseInline(strong) });
    else parts.push({ kind: "em", children: parseInline(em) });
    last = start + match[0].length;
  }

  if (last < text.length) parts.push({ kind: "text", value: text.slice(last) });
  return parts;
}

/** Inline text with its marks removed. */
export function stripInline(text: string): string {
  const flatten = (parts: InlinePart[]): string =>
    parts.map((part) => ("value" in part ? part.value : flatten(part.children))).join("");
  return flatten(parseInline(text));
}

/** The words a reader reads in a block: captions and labels count, alt text does not. */
function blockText(block: PostBlock): string[] {
  switch (block.type) {
    case "p":
    case "h2":
    case "h3":
    case "quote":
      return [block.text];
    case "list":
      return block.items;
    case "code":
      return [block.code];
    case "image":
    case "gallery":
      return block.caption ? [block.caption] : [];
    case "callout":
      return [block.title, block.text];
    case "table":
      return [...(block.caption ? [block.caption] : []), ...block.head, ...block.rows.flat()];
    case "stats":
      return block.items.flatMap((item) => [item.value, item.label]);
    case "youtube":
      return [block.title];
    case "appCard":
    case "divider":
      return [];
  }
}

export function wordCount(blocks: PostBlock[]): number {
  return blocks
    .flatMap(blockText)
    .map(stripInline)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** About 200 words a minute, never less than one. */
export function readingMinutes(blocks: PostBlock[]): number {
  return Math.max(1, Math.round(wordCount(blocks) / 200));
}
