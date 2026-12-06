"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "./Icon";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia(REDUCED).matches;

type Props = {
  src: string;
  poster: string;
  /** Describes what the footage shows (for screen readers). */
  label: string;
  /** Extra gate on top of "is on screen", e.g. a scroll stage. */
  active?: boolean;
  loop?: boolean;
  /** Show the pause/play toggle (WCAG 2.2.2 for motion longer than 5s). */
  controls?: boolean;
  controlsClassName?: string;
  className?: string;
  /** Hide the strip of app icons at the bottom of the source recording. */
  cropBottom?: boolean;
  /** Called on every timeupdate with the current playback time in seconds. */
  onTime?: (seconds: number) => void;
};

/**
 * Silent, inline background-style video.
 * - Nothing downloads until it is on screen (preload="none"); it pauses off screen.
 * - Users who prefer reduced motion get the poster and a Play button instead of autoplay.
 */
export function AmbientVideo({
  src,
  poster,
  label,
  active = true,
  loop = true,
  controls = true,
  controlsClassName = "bottom-4 left-4",
  className = "",
  cropBottom = true,
  onTime,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  /** null until the user presses the button; then their choice wins over the default. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const [playing, setPlaying] = useState(false);
  const userPaused = choice ? choice === "pause" : reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visible && active && !userPaused) {
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }, [visible, active, userPaused]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={ref}
        className={`absolute object-cover object-top ${
          cropBottom ? "top-0 -left-[2.5%] h-[108%] w-[105%]" : "inset-0 h-full w-full"
        }`}
        src={src}
        poster={poster}
        muted
        playsInline
        loop={loop}
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={onTime ? (e) => onTime(e.currentTarget.currentTime) : undefined}
      />
      {controls && (
        <button
          type="button"
          onClick={() => setChoice(playing ? "pause" : "play")}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`absolute z-10 flex h-10 w-10 items-center justify-center rounded-full border border-beige-50/40 bg-plum-950/55 text-beige-50 backdrop-blur-md transition-colors duration-300 hover:border-gold-300 hover:text-gold-200 ${controlsClassName}`}
        >
          <Icon name={playing ? "pause" : "play"} size={16} />
          {reduced && !playing && <span className="sr-only">Motion is reduced; play on request</span>}
        </button>
      )}
    </div>
  );
}
