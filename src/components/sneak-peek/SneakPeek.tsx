"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { amenities } from "@/data/amenities";
import { formatPrice, rooms, type Room } from "@/data/rooms";
import { spaces, type Space, type SpaceMedia } from "@/data/sneakPeek";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";
import { ArchFrame, archPath } from "./ArchFrame";
import { CinemaVideo } from "./CinemaVideo";
import { Hotspot } from "./Hotspot";
import { InstagramMoments } from "./InstagramMoments";
import { Portal } from "./Portal";

type Tone = "light" | "dark";
type Open = (space: Space, index: number) => void;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const space = (id: string) => spaces.find((s) => s.id === id)!;
const depth = (n: number) => ({ "--depth": n }) as CSSProperties;

/**
 * Sneak Peek: enter through the arch, then walk the hotel space by space.
 * A 2.5D experience built from the hotel's real photographs and footage:
 * scroll-linked depth, doorway thresholds, pointer parallax and hotspots.
 * No 3D engine: there is no 3D model or 360° footage to navigate, so none is faked.
 */
export function SneakPeek() {
  const [viewer, setViewer] = useState<{ items: SpaceMedia[]; index: number } | null>(null);
  const [active, setActive] = useState(spaces[0].id);
  const explore = useRef<HTMLDivElement>(null);

  const open: Open = (s, index) => setViewer({ items: s.media, index });

  // Scroll: each space gets --sp (how far it has passed) and --in (arrival), and the
  // wayfinder learns which space the visitor is standing in.
  useEffect(() => {
    const root = explore.current;
    if (!root) return;
    const sections = [...root.querySelectorAll<HTMLElement>("[data-space]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      let current = sections[0].dataset.space!;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= vh * 0.45) current = s.dataset.space!;
        if (r.bottom < -vh || r.top > vh * 2) continue;
        s.style.setProperty("--sp", clamp((vh - r.top) / (vh + r.height)).toFixed(4));
        s.style.setProperty("--in", clamp((vh - r.top) / (vh * 0.8)).toFixed(4));
      }
      setActive(current);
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

  // Pointer parallax on compositions (mouse and trackpad only, never with reduced motion).
  useEffect(() => {
    const root = explore.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups = [...root.querySelectorAll<HTMLElement>("[data-tilt]")].map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      };
      const leave = () => {
        el.style.setProperty("--mx", "0");
        el.style.setProperty("--my", "0");
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  const entered = () => document.getElementById(`space-${spaces[0].id}-h`)?.focus({ preventScroll: true });

  return (
    <>
      <Portal onEntered={entered} />

      <div ref={explore} id="explore" className="relative bg-beige-50">
        <Wayfinder active={active} />

        <SpaceSection s={space("entrance")} className="bg-beige-50">
          <Entrance open={open} />
        </SpaceSection>
        <SpaceSection s={space("guest-rooms")} className="bg-beige-100">
          <GuestRooms open={open} />
        </SpaceSection>
        <SpaceSection s={space("executive")} tone="dark" className="bg-linear-to-b from-[#2a0c1f] via-[#341024] to-plum-950">
          <Executive open={open} />
        </SpaceSection>
        <SpaceSection s={space("common-areas")} className="bg-beige-50">
          <CommonAreas open={open} />
        </SpaceSection>
        <SpaceSection s={space("amenities")} className="bg-beige-100">
          <Amenities open={open} />
        </SpaceSection>
        <SpaceSection s={space("experience")} tone="dark" className="bg-plum-950">
          <Experience />
        </SpaceSection>
      </div>

      <Lightbox
        items={viewer?.items ?? []}
        index={viewer?.index ?? null}
        onChange={(index) => setViewer((v) => (v ? { ...v, index } : v))}
        onClose={() => setViewer(null)}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Wayfinder({ active }: { active: string }) {
  const list = useRef<HTMLOListElement>(null);
  const index = spaces.findIndex((s) => s.id === active);

  // Keep the current stop in view on narrow screens.
  useEffect(() => {
    const ol = list.current;
    const el = ol?.querySelector<HTMLElement>("[aria-current]");
    if (!ol || !el || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: el.offsetLeft - ol.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Hotel spaces" className="sticky top-20 z-30 border-b border-gold-300/40 bg-beige-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-3 sm:px-8">
        <p className="eyebrow hidden shrink-0 text-gold-700 xl:block">Sneak Peek</p>
        <ol ref={list} className="flex flex-1 gap-1 overflow-x-auto py-2 [scrollbar-width:none] xl:justify-end">
          {spaces.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#space-${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className="group flex items-center gap-2 rounded-full px-3.5 py-2 text-plum-900 transition-colors duration-300 hover:bg-beige-200/70 aria-[current=location]:bg-plum-900 aria-[current=location]:text-beige-50"
              >
                <span className="font-display text-lg leading-none text-gold-700 group-aria-[current=location]:text-gold-300">{s.numeral}</span>
                <span className="font-accent">{s.short}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div
        aria-hidden="true"
        className="h-px origin-left bg-linear-to-r from-gold-500 to-gold-300 transition-transform duration-700 ease-luxe"
        style={{ transform: `scaleX(${(index + 1) / spaces.length})` }}
      />
    </nav>
  );
}

function SpaceSection({ s, tone = "light", className, children }: { s: Space; tone?: Tone; className: string; children: ReactNode }) {
  const i = spaces.indexOf(s);
  const next = spaces[i + 1];
  const dark = tone === "dark";
  return (
    <section
      id={`space-${s.id}`}
      data-space={s.id}
      aria-labelledby={`space-${s.id}-h`}
      className={`sp-space relative scroll-mt-36 overflow-hidden py-20 sm:py-28 ${className}`}
    >
      {/* The doorway you pass through on the way in */}
      <div aria-hidden="true" className="sp-threshold pointer-events-none absolute top-[4%] left-1/2 h-[88%]" style={{ aspectRatio: 0.62 }}>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <path d={archPath("ogee", 0.62)} fill="none" stroke={dark ? "#e2c88d" : "#b48a43"} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div className="flex items-start gap-5">
            <span aria-hidden="true" className={`font-display text-6xl leading-[0.9] sm:text-7xl ${dark ? "text-gold-300/80" : "text-gold-600"}`}>
              {s.numeral}
            </span>
            <div>
              <p className={`eyebrow ${dark ? "text-gold-300" : "text-gold-700"}`}>{s.eyebrow}</p>
              <h2
                id={`space-${s.id}-h`}
                tabIndex={-1}
                className={`display mt-2 text-4xl outline-none sm:text-6xl ${dark ? "text-beige-50" : "text-plum-900"}`}
              >
                {s.title}
              </h2>
            </div>
          </div>
          <div className="lg:justify-self-end">
            <p className={`max-w-xl text-lg leading-relaxed ${dark ? "text-beige-100/80" : "text-muted"}`}>{s.text}</p>
            {s.facts && (
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {s.facts.map((f) => (
                  <li key={f.text} className={`flex items-center gap-2 text-sm ${dark ? "text-beige-100/80" : "text-ink"}`}>
                    <Icon name={f.icon} size={16} className={dark ? "text-gold-300" : "text-gold-700"} />
                    {f.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 sm:mt-20">{children}</div>

        {next && (
          <div className="mt-20 flex justify-end">
            <a
              href={`#space-${next.id}`}
              className={`group inline-flex items-center gap-3 font-accent uppercase transition-colors ${dark ? "text-gold-200 hover:text-gold-300" : "text-plum-900 hover:text-plum-600"}`}
            >
              <span className="hidden sm:inline">Continue to</span> {next.name}
              <span className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-500 group-hover:translate-y-1 ${dark ? "border-gold-300/50" : "border-plum-900/25"}`}>
                <Icon name="arrowDown" size={16} />
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/** A photograph in an arch, opening the viewer on click. */
function Photo({
  open,
  s,
  i,
  shape,
  aspect,
  sizes,
  className = "",
  d = 0,
  glow = false,
  hotspots = false,
  walk = false,
  position = "",
}: {
  open: Open;
  s: Space;
  i: number;
  shape: "ogee" | "cusped" | "round" | "segment";
  aspect: number;
  sizes: string;
  className?: string;
  d?: number;
  glow?: boolean;
  hotspots?: boolean;
  walk?: boolean;
  position?: string;
}) {
  const m = s.media[i];
  return (
    <div className={`sp-depth ${className}`} style={depth(d)}>
      <ArchFrame
        shape={shape}
        aspect={aspect}
        glow={glow}
        onOpen={() => open(s, i)}
        openLabel={`View photo: ${m.caption}`}
        overlay={hotspots && s.hotspots?.map((h) => <Hotspot key={h.title} {...h} />)}
      >
        <Image src={m.src} alt={m.alt} fill sizes={sizes} className={`object-cover ${position} ${walk ? "sp-walk" : ""}`} />
      </ArchFrame>
    </div>
  );
}

function RoomRates({ ids, tone = "light" }: { ids: Room["id"][]; tone?: Tone }) {
  const dark = tone === "dark";
  return (
    <ul className={`mt-16 divide-y border-y ${dark ? "divide-gold-300/20 border-gold-300/20" : "divide-gold-300/50 border-gold-300/50"}`}>
      {ids.map((id) => {
        const r = rooms.find((x) => x.id === id)!;
        return (
          <li key={id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className={`font-display text-3xl ${dark ? "text-beige-50" : "text-plum-900"}`}>{r.name}</p>
              <p className={`mt-1 text-sm ${dark ? "text-beige-200/70" : "text-muted"}`}>
                {r.guests} · {r.bed}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className={dark ? "text-beige-200/70" : "text-muted"}>
                From <span className={`font-display text-3xl ${dark ? "text-gold-200" : "text-plum-900"}`}>{formatPrice(r.price)}</span> / night
              </p>
              <Link
                href={`/rooms/${r.id}`}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-accent transition-colors ${
                  dark ? "border-gold-300/50 text-gold-200 hover:bg-gold-300 hover:text-plum-950" : "border-plum-900/25 text-plum-900 hover:bg-plum-900 hover:text-beige-50"
                }`}
              >
                View room <Icon name="arrow" size={14} />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------ Spaces ------------------------------ */

function Entrance({ open }: { open: Open }) {
  const s = space("entrance");
  const v = s.media[1];
  return (
    <div data-tilt className="relative sm:pb-10">
      <Photo open={open} s={s} i={0} shape="segment" aspect={1672 / 941} sizes="(min-width: 1024px) 70vw, 100vw" className="lg:w-[84%]" d={18} glow hotspots />
      <div className="sp-depth relative mr-3 -mt-4 ml-auto w-[42%] sm:absolute sm:right-0 sm:-bottom-4 sm:m-0 sm:w-[24%] lg:bottom-[-3%] lg:w-[22%]" style={depth(70)}>
        <ArchFrame shape="round" aspect={9 / 16} onOpen={() => open(s, 1)} openLabel={`Play video: ${v.caption}`}>
          <AmbientVideo src={v.src} poster={v.poster!} label={v.alt} controlsClassName="bottom-3 left-1/2 -translate-x-1/2" />
        </ArchFrame>
        <p className="mt-3 text-center font-accent text-gold-700">{v.caption}</p>
      </div>
    </div>
  );
}

function GuestRooms({ open }: { open: Open }) {
  const s = space("guest-rooms");
  return (
    <>
      <div data-tilt className="relative grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="relative pb-20 lg:col-span-7 lg:pb-0">
          <Photo open={open} s={s} i={0} shape="cusped" aspect={1.5} sizes="(min-width: 1024px) 56vw, 100vw" d={16} glow hotspots />
          <Photo open={open} s={s} i={1} shape="round" aspect={0.75} sizes="(min-width: 1024px) 18vw, 36vw" className="absolute -bottom-2 left-4 w-[34%] lg:-bottom-12 lg:left-auto lg:-right-6 lg:w-[30%]" d={60} />
        </div>
        <div className="grid grid-cols-2 items-start gap-4 lg:col-span-5 lg:gap-6">
          <Photo open={open} s={s} i={2} shape="ogee" aspect={0.7} sizes="(min-width: 1024px) 20vw, 50vw" d={34} position="object-[40%_50%]" />
          <Photo open={open} s={s} i={3} shape="round" aspect={0.7} sizes="(min-width: 1024px) 20vw, 50vw" className="mt-14" d={52} />
        </div>
      </div>
      <RoomRates ids={["deluxe", "suite"]} />
    </>
  );
}

function Executive({ open }: { open: Open }) {
  const s = space("executive");
  return (
    <>
      <div data-tilt className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <Photo open={open} s={s} i={0} shape="ogee" aspect={1.5} sizes="(min-width: 1024px) 64vw, 100vw" d={16} glow hotspots />
        </div>
        <div className="lg:col-span-4">
          <Photo open={open} s={s} i={1} shape="cusped" aspect={0.72} sizes="(min-width: 1024px) 30vw, 70vw" className="mx-auto w-[72%] lg:w-full" d={56} position="object-[30%_50%]" />
        </div>
      </div>
      <RoomRates ids={["executive"]} tone="dark" />
    </>
  );
}

function CommonAreas({ open }: { open: Open }) {
  const s = space("common-areas");
  return (
    <div data-tilt className="relative mx-auto w-full max-w-[32rem]">
      <Photo open={open} s={s} i={0} shape="ogee" aspect={0.8} sizes="(min-width: 640px) 32rem, 100vw" d={14} glow hotspots walk />
    </div>
  );
}

function Amenities({ open }: { open: Open }) {
  const s = space("amenities");
  return (
    <div data-tilt className="grid gap-14 lg:grid-cols-12 lg:items-center">
      <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-6">
        <Photo open={open} s={s} i={0} shape="round" aspect={0.68} sizes="(min-width: 1024px) 24vw, 50vw" d={28} glow position="object-[45%_50%]" />
        <Photo open={open} s={s} i={1} shape="round" aspect={0.68} sizes="(min-width: 1024px) 24vw, 50vw" className="mt-16" d={54} glow position="object-[55%_50%]" />
      </div>
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-6">
        {amenities.map((a) => (
          <li key={a.title} className="flex items-center gap-4 border-b border-gold-300/50 py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-gold-700">
              <Icon name={a.icon} size={18} />
            </span>
            <span>
              <span className="block font-display text-xl text-plum-900">{a.title}</span>
              <span className="block text-sm text-muted">{a.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  const s = space("experience");
  const v = s.media[0];
  return (
    <>
      <CinemaVideo src={v.src} poster={v.poster!} label={v.alt} title={v.caption} />
      <div className="mt-28">
        <InstagramMoments />
      </div>
      <div className="mt-28 text-center">
        <p className="eyebrow text-gold-300">Your room is ready when you are</p>
        <p className="display mx-auto mt-4 max-w-3xl text-4xl text-beige-50 sm:text-6xl">
          Don&rsquo;t just look at Vasudha. <em className="text-gold-sheen">Step inside.</em>
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/rooms" arrow>
            View rooms and rates
          </ButtonLink>
          <ButtonLink href="/booking" variant="outlineLight">
            Book your stay
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
