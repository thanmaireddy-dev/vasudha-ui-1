"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";

/** Hero mosaic for a room: one large photo, two small, and a button into the full viewer. */
export function RoomGallery({ items, name }: { items: LightboxItem[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = items.filter((i) => i.type === "image");
  const tiles = photos.slice(0, 3);

  return (
    <>
      <div className="grid h-[52svh] min-h-[22rem] grid-cols-4 grid-rows-2 gap-3 sm:h-[64svh]">
        {tiles.map((t, i) => (
          <button
            key={t.src}
            type="button"
            onClick={() => setOpen(items.indexOf(t))}
            className={`group relative overflow-hidden rounded-2xl ${
              i === 0 ? "col-span-4 row-span-2 sm:col-span-3" : "hidden sm:block"
            }`}
            aria-label={`Open photo ${i + 1} of ${items.length}: ${t.caption}`}
          >
            <Image
              src={t.src}
              alt={t.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width:640px) 75vw, 100vw" : "25vw"}
              className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-plum-950/0 transition-colors duration-500 group-hover:bg-plum-950/15" />
          </button>
        ))}
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="inline-flex items-center gap-2 rounded-full border border-plum-900/20 bg-beige-50 px-5 py-2.5 text-[0.72rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all duration-500 hover:border-gold-500 hover:bg-gold-300"
        >
          <Icon name="expand" size={16} />
          View all {items.length} photos &amp; video
          <span className="sr-only"> of the {name}</span>
        </button>
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
