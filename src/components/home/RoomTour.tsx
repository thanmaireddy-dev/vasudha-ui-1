"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { videos } from "@/data/media";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { ButtonLink } from "@/components/ui/Button";

/** Chapters of the room-tour footage; `from` is the second each one starts. */
const chapters = [
  { from: 0, title: "Rest, beautifully.", text: "Crisp white linens on beds made up with care, ready the moment you arrive." },
  { from: 3, title: "Light that lingers.", text: "A softly lit headboard and calm, pale interiors for slow evenings in." },
  { from: 8.5, title: "Room to settle in.", text: "A quiet corner with seating and a table for morning tea or an evening's work." },
  { from: 13.5, title: "Twin rooms, too.", text: "Separate beds, a work desk and a wardrobe for friends, colleagues and family." },
];

/**
 * Real footage from the hotel, framed in a gold arch that opens up and zooms in
 * as it scrolls to the centre of the screen. Chapter text follows the video.
 */
export function RoomTour() {
  const sectionRef = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      // 0 when the section top meets the bottom of the screen, 1 when it is centred.
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)));
      el.style.setProperty("--zoom", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onTime = (t: number) => {
    let i = 0;
    chapters.forEach((c, idx) => {
      if (t >= c.from) i = idx;
    });
    setChapter((prev) => (prev === i ? prev : i));
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tour-h"
      className="relative overflow-hidden bg-plum-950 py-24 text-beige-100 sm:py-32"
      style={{ "--zoom": 0 } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-rose-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow text-gold-300">Real rooms · Filmed at the hotel</p>
          <h2 id="tour-h" className="display mt-5 text-5xl text-beige-50 sm:text-6xl lg:text-7xl">
            Step inside.
          </h2>
          <p className="mt-6 max-w-lg text-lg text-beige-200/85">
            Filmed at the hotel: a walk through the rooms our guests come home to.
          </p>

          <ol className="mt-12 space-y-1">
            {chapters.map((c, i) => {
              const on = i === chapter;
              return (
                <li
                  key={c.title}
                  aria-current={on ? "step" : undefined}
                  className={`relative border-l py-4 pl-7 transition-all duration-700 ease-luxe ${
                    on ? "border-gold-300" : "border-beige-50/15"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 -left-[5px] h-2.5 w-2.5 rotate-45 border transition-colors duration-700 ${
                      on ? "border-gold-300 bg-gold-300" : "border-beige-50/30 bg-plum-950"
                    }`}
                  />
                  <p
                    className={`font-display text-2xl transition-colors duration-700 sm:text-3xl ${
                      on ? "text-beige-50" : "text-beige-50/45"
                    }`}
                  >
                    {c.title}
                  </p>
                  <p
                    className={`grid grid-cols-[minmax(0,1fr)] transition-all duration-700 ease-luxe ${
                      on ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden text-beige-200/80">{c.text}</span>
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-12 flex flex-wrap gap-4">
            <ButtonLink href="/rooms" arrow>
              Choose your room
            </ButtonLink>
            <ButtonLink href="/gallery" variant="outlineLight">
              Full gallery
            </ButtonLink>
          </div>
        </div>

        {/* The arch: starts narrow and rounded, opens and zooms as it reaches centre */}
        <div className="order-1 mx-auto w-full max-w-[22rem] lg:order-2 lg:w-[min(46svh,26rem)] lg:max-w-none">
          <div
            className="relative aspect-[30/49] overflow-hidden border border-gold-300/70 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8),0_0_0_8px_rgb(226_200_141/0.08)] will-change-transform motion-reduce:!transform-none"
            style={{
              transform: "scale(calc(0.82 + var(--zoom) * 0.18))",
              borderRadius: "calc((1 - var(--zoom)) * 11rem + 1.75rem) calc((1 - var(--zoom)) * 11rem + 1.75rem) 1.75rem 1.75rem",
            }}
          >
            <AmbientVideo
              src={videos.roomTour.src}
              poster={videos.roomTour.poster}
              label={videos.roomTour.label}
              onTime={onTime}
              controlsClassName="bottom-4 right-4"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-950/50 via-transparent to-plum-950/10"
            />
          </div>
          <p className="mt-5 text-center text-xs tracking-[0.26em] text-beige-200/60 uppercase">
            Vasudha Stay Inn · Jagtial
          </p>
        </div>
      </div>
    </section>
  );
}
