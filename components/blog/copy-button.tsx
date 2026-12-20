"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, TextSelect } from "lucide-react";

type State = "idle" | "copied" | "selected";

/**
 * Copies the code of the block it sits in. It reads the text from the page
 * rather than taking it as a prop, so the code is not serialised a second
 * time into the RSC payload. Where the clipboard is refused, it selects the
 * code instead, for the keyboard shortcut.
 */
export function CopyButton({
  label,
  ariaLabel,
  copied,
  selected,
  failed,
}: {
  label: string;
  ariaLabel: string;
  copied: string;
  selected: string;
  failed: string;
}) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const code = event.currentTarget.closest("figure")?.querySelector("pre code");
    if (!code) return;

    let next: State;
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
      next = "copied";
    } catch {
      window.getSelection()?.selectAllChildren(code);
      next = "selected";
    }

    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  }

  const Icon = state === "copied" ? Check : state === "selected" ? TextSelect : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={ariaLabel}
        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent-line hover:text-fg"
      >
        <Icon className="size-3.5" aria-hidden="true" />
        <span aria-hidden="true">
          {state === "copied" ? copied : state === "selected" ? selected : label}
        </span>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? copied : state === "selected" ? failed : ""}
      </span>
    </>
  );
}
