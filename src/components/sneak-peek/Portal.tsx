"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { portal } from "@/data/sneakPeek";
import { ArchFrame } from "./ArchFrame";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The entrance: a grand illuminated arch with the hotel inside it.
 * Scrolling through the pinned section (or pressing the button) carries the
 * camera forward through the opening into warm light, and the tour begins.
 */
export function Portal({ onEntered }: { onEntered: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const animating = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp(-el.getBoundingClientRect().top / total) : 0;
      el.style.setProperty("--pp", p.toFixed(4));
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

  /** Glide the camera through the arch: a timed scroll through the pinned section. */
  const enter = () => {
    const el = ref.current;
    if (!el || animating.current) return;
    const target = el.offsetTop + el.offsetHeight;
    if (reducedMotion()) {
      window.scrollTo({ top: target, behavior: "instant" });
      onEntered();
      return;
    }
    const start = window.scrollY;
    const duration = 2200;
    const t0 = performance.now();
    const root = document.documentElement;
    const prevBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    animating.current = true;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });

    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      if (!cancelled) window.scrollTo(0, start + (target - start) * easeInOut(t));
      if (t < 1 && !cancelled) {
        requestAnimationFrame(step);
        return;
      }
      root.style.scrollBehavior = prevBehavior;
      animating.current = false;
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      if (!cancelled) onEntered();
    };
    requestAnimationFrame(step);
  };

  return (
    <section ref={ref} aria-labelledby="sp-title" className="sp-portal relative h-[230svh] bg-plum-950 motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-svh motion-reduce:pb-16">
        {/* The wall: lattice, a warm wash and a floor that catches the light */}
        <div aria-hidden="true" className="sp-jali absolute inset-0 opacity-[0.07]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgb(118_40_62/0.55),transparent_62%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[22%] bg-linear-to-t from-[#2a0f22] via-plum-950/70 to-transparent" />

        {/* The architecture. Everything inside scales together as the camera moves in. */}
        <div className="absolute inset-x-0 top-[12svh] flex justify-center md:top-1/2 md:-translate-y-[47%] md:pl-[18vw]">
          <div className="sp-arch-scene relative" style={{ ["--origin-y" as string]: "56%" }}>
            {/* Pilasters */}
            <div aria-hidden="true" className="absolute top-[34%] bottom-0 -left-[13%] w-[9%] rounded-t-sm border border-gold-400/35 bg-linear-to-b from-[#4a1a33] via-[#3a1229] to-[#22091b] shadow-[inset_0_0_18px_rgb(0_0_0/0.45)]">
              <span className="absolute -top-2 -inset-x-[22%] h-2 rounded-sm border border-gold-400/50 bg-[#5a2340]" />
            </div>
            <div aria-hidden="true" className="absolute top-[34%] bottom-0 -right-[13%] w-[9%] rounded-t-sm border border-gold-400/35 bg-linear-to-b from-[#4a1a33] via-[#3a1229] to-[#22091b] shadow-[inset_0_0_18px_rgb(0_0_0/0.45)]">
              <span className="absolute -top-2 -inset-x-[22%] h-2 rounded-sm border border-gold-400/50 bg-[#5a2340]" />
            </div>

            {/* Outer moulding */}
            <ArchFrame shape="ogee" aspect={0.66} className="h-[min(48svh,104vw)] md:h-[74svh]" outline>
              <div className="absolute inset-0 bg-linear-to-b from-[#5b2240] via-[#3d1430] to-[#260b1e]" />
              <div className="sp-jali absolute inset-0 opacity-[0.12]" />
            </ArchFrame>

            {/* Keystone */}
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 border border-gold-300 bg-linear-to-br from-gold-200 to-gold-500 shadow-[0_0_18px_rgb(226_200_141/0.8)]" />

            {/* The opening, with the hotel inside */}
            <div className="absolute inset-x-[9%] top-[8%] bottom-0">
              <ArchFrame shape="ogee" aspect={0.59} className="h-full w-full" fill outline glow>
                <Image
                  src={portal.image}
                  alt={portal.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 768px) 900px, 100vw"
                  className="sp-portal-photo object-cover object-[60%_50%]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-plum-950/55 via-transparent to-plum-950/10" />
              </ArchFrame>
            </div>

            {/* Steps */}
            <div aria-hidden="true" className="absolute -bottom-3 -inset-x-[16%] h-3 rounded-sm border-t border-gold-400/50 bg-[#2e0d24]" />
            <div aria-hidden="true" className="absolute -bottom-6 -inset-x-[24%] h-3 rounded-sm border-t border-gold-400/30 bg-[#240a1c]" />
          </div>
        </div>

        {/* Invitation */}
        <div className="sp-portal-copy absolute inset-x-0 bottom-[4svh] px-6 text-center md:inset-x-auto md:top-1/2 md:bottom-auto md:left-[max(2rem,calc(50%-36rem))] md:w-[min(23rem,27vw)] md:-translate-y-1/2 md:px-0 md:text-left">
          <p className="eyebrow text-gold-300">Sneak Peek</p>
          <h1 id="sp-title" className="display mt-3 text-[2.3rem] text-beige-50 sm:text-5xl lg:text-6xl">
            Step Inside <em className="text-gold-sheen">Vasudha</em>
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[0.95rem] text-beige-100/80 md:mx-0 md:mt-4 md:text-lg">
            Experience the warmth, comfort, and elegance of Vasudha Stay Inn before you arrive.
          </p>
          <button
            type="button"
            onClick={enter}
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-linear-to-r from-gold-300 via-gold-400 to-gold-300 bg-[length:200%_100%] bg-left px-7 py-3.5 font-accent text-plum-950 shadow-[0_10px_34px_-10px_rgb(207_169_98/0.9)] transition-all duration-500 hover:bg-right"
          >
            View rooms and rates
            <Icon name="arrow" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </div>

        <p aria-hidden="true" className="sp-portal-cue absolute right-[max(2rem,calc(50%-36rem))] bottom-10 hidden items-center gap-2 font-accent text-beige-200/60 md:flex">
          <Icon name="arrowDown" size={14} className="scroll-cue" /> Scroll to enter
        </p>

        {/* The warm light on the other side of the arch */}
        <div aria-hidden="true" className="sp-portal-light pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fcf8f2_0%,#fcf8f2_45%,#f0dfb8_100%)]" />
      </div>
    </section>
  );
}
