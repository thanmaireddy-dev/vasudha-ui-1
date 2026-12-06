"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery, galleryCategories, type GalleryItem } from "@/data/media";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";

const shapeClass: Record<GalleryItem["shape"], string> = {
  wide: "col-span-2",
  tall: "row-span-2",
  square: "",
};

/** Filterable masonry of photos and videos; any tile opens the shared lightbox. */
export function GalleryGrid() {
  const [cat, setCat] = useState<(typeof galleryCategories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? gallery : gallery.filter((g) => g.category === cat);

  return (
    <>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className="rounded-full border border-plum-900/15 px-5 py-2.5 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all duration-500 ease-luxe hover:border-plum-900/50 aria-pressed:border-plum-900 aria-pressed:bg-plum-900 aria-pressed:text-beige-50"
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
      </div>

      <ul className="mt-10 grid auto-rows-[11rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4">
        {items.map((g, i) => (
          <li key={g.src} className={`${shapeClass[g.shape]} animate-[fadein_0.6s_ease-out]`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-plum-900"
            >
              <span className="sr-only">{g.type === "video" ? "Play video:" : "Open photo:"} </span>
              <Image
                src={g.type === "video" ? g.poster! : g.src}
                alt={g.alt}
                fill
                sizes={g.shape === "wide" ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                className={`object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-110 ${
                  g.type === "video" ? "object-top" : ""
                }`}
              />
              <span className="absolute inset-0 bg-linear-to-t from-plum-950/80 via-plum-950/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              {g.type === "video" && (
                <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/80 bg-plum-950/50 text-gold-200 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                  <Icon name="play" size={20} />
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 p-4 text-left sm:p-5">
                <span className="eyebrow block text-[0.58rem] text-gold-300">{g.category}</span>
                <span className="mt-1 block font-display text-lg leading-tight text-beige-50 sm:text-xl">
                  {g.caption}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
