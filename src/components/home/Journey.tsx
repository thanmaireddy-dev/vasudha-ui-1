"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { rooms, formatPrice } from "@/data/rooms";
import { site } from "@/data/site";
import { videos } from "@/data/media";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { Icon } from "@/components/ui/Icon";
import { BookingBar } from "./BookingBar";

/* Maps p from [a,b] to [0,1], clamped. */
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
/* Fade in over [a,b], hold, fade out over [c,d]. */
const band = (p: number, a: number, b: number, c: number, d: number) =>
  Math.min(seg(p, a, b), 1 - seg(p, c, d));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The scroll-driven "arrival" from the reference video:
 *   1. the facade at dusk          — "A stay worth arriving for."
 *   2. we push through the doors into the corridor — "Make yourself at home."
 *   3. room categories float in    — "Find your kind of stay."
 *   4. we glide into the suite, and the booking bar rises.
 *
 * Scroll progress becomes CSS custom properties; all motion is transform/opacity
 * on the compositor, so there is no layout shift. Phase 2 swaps the stills for
 * the hotel's own zoom footage, scrubbed by the same progress value.
 */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(1);
  const [roomOn, setRoomOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));

      const zoom1 = ease(seg(p, 0.02, 0.26));
      const zoom4 = ease(seg(p, 0.66, 0.96));
      const vars: Record<string, number> = {
        "--s1": 1 + zoom1 * 2.4,
        "--o1": 1 - seg(p, 0.15, 0.26),
        "--t1": 1 - seg(p, 0.02, 0.1),
        "--s2": 1.02 + seg(p, 0.15, 0.72) * 0.22,
        "--t2": band(p, 0.24, 0.31, 0.38, 0.44),
        "--t3": band(p, 0.44, 0.51, 0.62, 0.68),
        "--d2": seg(p, 0.46, 0.52) * 0.45,
        "--o4": seg(p, 0.64, 0.74),
        "--s4": 1.25 - zoom4 * 0.25,
        "--t4": seg(p, 0.82, 0.9),
      };
      for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v.toFixed(4));

      setStage(p < 0.1 ? 1 : p < 0.44 ? 2 : p < 0.66 ? 3 : p >= 0.84 ? 4 : 0);
      setRoomOn(p > 0.6);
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

  return (
    <section
      ref={ref}
      aria-label="Arrive at Vasudha Stay Inn"
      className="journey relative h-[520svh] bg-plum-950"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Scene layers — decorative, the panels carry the meaning */}
        <div className="j-layer j-corridor">
          <Image
            src="/images/hotel-corridor.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="j-layer j-room">
          <Image
            src="/images/suite-room.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover max-md:hidden"
          />
          {/* Phones are portrait like the footage, so they get the real room tour */}
          <div className="md:hidden">
            <AmbientVideo
              src={videos.roomTour.src}
              poster={videos.roomTour.poster}
              label={videos.roomTour.label}
              active={roomOn}
              controlsClassName="top-24 right-4"
            />
          </div>
        </div>
        <div className="j-layer j-facade">
          <Image
            src="/images/hotel-exterior.webp"
            alt="Vasudha Stay Inn's illuminated facade at dusk"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[70%_50%] max-md:hidden"
          />
          <div className="md:hidden">
            <AmbientVideo
              src={videos.exterior.src}
              poster={videos.exterior.poster}
              label={videos.exterior.label}
              active={stage === 1}
              loop={false}
              controls={false}
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(25_10_23/0.55)_100%)]"
        />

        {/* 1 — Arrival */}
        <div className="j-panel j-p1 items-end bg-linear-to-t from-plum-950/85 via-plum-950/20 to-transparent">
          <div className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-24">
            <p className="eyebrow text-gold-300">Welcome to Vasudha · {site.region}</p>
            <h1 className="display mt-5 max-w-3xl text-[3.2rem] text-beige-50 sm:text-7xl lg:text-[6.2rem]">
              A stay worth
              {" "}<br />
              <em className="text-gold-sheen font-normal">arriving for.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg text-beige-100/85">
              Luxury rooms in Jagtial. Modern comfort, a personal welcome.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#welcome"
                inert={stage !== 1}
                className="group inline-flex items-center gap-3 rounded-full border border-beige-50/60 px-7 py-3.5 text-[0.76rem] tracking-[0.24em] text-beige-50 uppercase backdrop-blur-sm transition-all duration-500 hover:border-gold-300 hover:bg-beige-50/10 hover:text-gold-200"
              >
                Step inside
              </a>
              <span className="scroll-cue flex items-center gap-2 text-xs tracking-[0.26em] text-beige-100/70 uppercase" aria-hidden="true">
                <Icon name="arrowDown" size={16} /> Scroll to enter
              </span>
            </div>
          </div>
        </div>

        {/* 2 — The welcome */}
        <div
          className="j-panel j-p2 items-center justify-end bg-linear-to-l from-plum-950/60 via-plum-950/15 to-transparent"
          aria-hidden={stage !== 2}
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <div className="ml-auto max-w-md rounded-2xl bg-plum-950/40 p-7 backdrop-blur-[3px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <h2 className="display text-5xl text-beige-50 drop-shadow-[0_4px_30px_rgb(0_0_0/0.45)] sm:text-6xl lg:text-7xl">
                Make yourself
                {" "}<br />
                at home.
              </h2>
              <p className="mt-5 text-lg text-beige-50/90 drop-shadow-[0_2px_12px_rgb(0_0_0/0.6)]">
                A personal welcome, from the moment you arrive.
              </p>
            </div>
          </div>
        </div>

        {/* 3 — Room categories */}
        <div className="j-panel j-p3 items-center" inert={stage !== 3}>
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
            <h2 className="display text-center text-5xl text-beige-50 sm:text-6xl lg:text-left lg:text-7xl">
              Find your kind
              {" "}<br />
              of stay.
            </h2>
            <ul className="grid gap-3 sm:grid-cols-3 lg:gap-4">
              {rooms.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/rooms/${r.id}`}
                    className="group block overflow-hidden rounded-xl border border-beige-50/25 bg-plum-950/55 backdrop-blur-md transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold-300 hover:shadow-glow"
                  >
                    <div className="relative hidden aspect-[4/3] overflow-hidden sm:block">
                      <Image
                        src={r.image}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 18vw, 30vw"
                        className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:block sm:text-center">
                      <p className="font-display text-xl whitespace-nowrap text-beige-50 sm:text-lg lg:text-xl">{r.name}</p>
                      <p className="text-sm text-gold-200 sm:mt-0.5">
                        {r.guests} · from {formatPrice(r.price)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 — Book the suite */}
        <div className="j-panel j-p4 items-end" inert={stage !== 4}>
          <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-8 sm:pb-14">
            <BookingBar title="Your stay" subtitle="Your private retreat in Jagtial" />
          </div>
        </div>
      </div>
    </section>
  );
}
