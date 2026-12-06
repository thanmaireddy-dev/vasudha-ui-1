"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { AmbientVideo } from "./AmbientVideo";
import { Icon } from "./Icon";

export type LightboxItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
};

type Props = {
  items: LightboxItem[];
  /** Index of the open item, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Full-screen viewer built on the native <dialog>: the browser handles the focus trap,
 * Esc to close and making the page behind inert. Arrow keys and swipes move between items.
 */
export function Lightbox({ items, index, onChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + items.length) % items.length);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-plum-950/96 p-0 text-beige-50 backdrop:bg-plum-950/80 backdrop:backdrop-blur-sm"
    >
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-sm tracking-[0.2em] text-beige-200/70 uppercase" aria-live="polite">
              {index! + 1} / {items.length}
              <span className="sr-only">: {item.caption}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-beige-50/25 transition-colors hover:border-gold-300 hover:text-gold-200"
              autoFocus
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {item.type === "image" ? (
              <div className="relative h-full w-full">
                <Image
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  className="animate-[fadein_0.5s_ease-out] object-contain"
                />
              </div>
            ) : (
              <div
                key={item.src}
                className="relative aspect-[30/49] h-full max-h-full max-w-full overflow-hidden rounded-2xl border border-gold-300/40"
              >
                <AmbientVideo
                  src={item.src}
                  poster={item.poster!}
                  label={item.alt}
                  controlsClassName="bottom-4 left-1/2 -translate-x-1/2"
                />
              </div>
            )}

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous"
                  className="absolute top-1/2 left-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-beige-50/25 bg-plum-950/40 backdrop-blur transition-colors hover:border-gold-300 hover:text-gold-200 sm:flex"
                >
                  <Icon name="chevronLeft" size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next"
                  className="absolute top-1/2 right-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-beige-50/25 bg-plum-950/40 backdrop-blur transition-colors hover:border-gold-300 hover:text-gold-200 sm:flex"
                >
                  <Icon name="chevronRight" size={22} />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
            <p className="display text-2xl text-beige-50 sm:text-3xl">{item.caption}</p>
            <div className="flex gap-2 sm:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-beige-50/25">
                <Icon name="chevronLeft" size={20} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-beige-50/25">
                <Icon name="chevronRight" size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
