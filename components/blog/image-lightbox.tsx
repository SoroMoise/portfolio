"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { PostImage } from "@/lib/content/blog";

/**
 * Opens an image at full size over the article, in a native `<dialog>`: the
 * browser handles Escape, the focus trap and giving the focus back. The
 * trigger stays a link to the file, for a new tab or a page without script.
 * An image taller than the screen scrolls rather than shrinking.
 */
export function ImageLightbox({
  image,
  closeLabel,
  className,
  children,
}: {
  image: Pick<PostImage, "src" | "alt" | "width" | "height">;
  closeLabel: string;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(true);
    dialog.current?.showModal();
  }

  function closeOutsideImage(event: React.MouseEvent<HTMLDialogElement>) {
    if (!(event.target instanceof HTMLImageElement)) dialog.current?.close();
  }

  return (
    <>
      <a href={image.src} onClick={show} className={className}>
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-label={image.alt}
        onClick={closeOutsideImage}
        onClose={() => setOpen(false)}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-black/90 backdrop:bg-transparent"
      >
        {open && (
          <>
            <button
              type="button"
              aria-label={closeLabel}
              className="fixed right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/80 text-white transition-colors hover:bg-black"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="flex min-h-full items-center justify-center px-4 py-18">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="100vw"
                loading="eager"
                className="h-auto max-w-full rounded-sm"
              />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
