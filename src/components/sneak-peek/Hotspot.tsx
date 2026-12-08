"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Hotspot as HotspotData } from "@/data/sneakPeek";

/** A glowing point on a photograph that reveals a short note (disclosure pattern). */
export function Hotspot({ x, y, title, text }: HotspotData) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const right = x > 55;
  const above = y > 62;

  return (
    <div
      ref={ref}
      className={`absolute ${open ? "z-30" : "z-20"}`}
      style={{ left: `${x}%`, top: `${y}%` }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/80 bg-plum-950/50 backdrop-blur-sm transition-transform duration-300 hover:scale-110 aria-expanded:bg-gold-300"
      >
        <span className="sp-hotspot-dot h-2.5 w-2.5 rounded-full bg-gold-300 group-aria-expanded:bg-plum-950" />
        <span className="sr-only">{title}</span>
      </button>
      <div
        id={id}
        hidden={!open}
        className={`absolute w-56 animate-[fadein_0.35s_ease-out] rounded-2xl border border-gold-300/50 bg-plum-950/90 p-4 text-left shadow-soft backdrop-blur-md sm:w-64 ${
          right ? "right-3" : "left-3"
        } ${above ? "bottom-7" : "top-7"}`}
      >
        <p className="font-display text-xl text-gold-200">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-beige-100/85">{text}</p>
      </div>
    </div>
  );
}
