"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ArchFrame } from "./ArchFrame";

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type Props = { src: string; poster: string; label: string; title: string };

/**
 * The hotel's room walk-through, presented like a screening: a wide arch with the
 * footage glowing behind, the portrait film in a tall arch at its centre, a large
 * play button, and real controls (play/pause, seek, restart). Nothing plays, and
 * nothing downloads, until the visitor presses play.
 */
export function CinemaVideo({ src, poster, label, title }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(0);
  const [length, setLength] = useState(0);

  const start = () => {
    setStarted(true);
    requestAnimationFrame(() => video.current?.play().catch(() => setPlaying(false)));
  };
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  return (
    <div className="relative">
      <ArchFrame shape="segment" aspect={16 / 9} fill className="aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/8]" outline glow>
        {/* The film, softly projected behind */}
        <Image src={poster} alt="" fill sizes="100vw" className="scale-125 object-cover opacity-50 blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(25_10_23/0.75))]" />

        <div className="absolute inset-y-[7%] left-1/2 -translate-x-1/2" style={{ aspectRatio: "450 / 760" }}>
          <ArchFrame shape="round" aspect={450 / 760} fill className="h-full w-full" outline>
            {started ? (
              <video
                ref={video}
                src={src}
                poster={poster}
                playsInline
                muted
                preload="auto"
                aria-label={label}
                onClick={toggle}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
                onEnded={() => setPlaying(false)}
                className="absolute top-0 -left-[2.5%] h-[108%] w-[105%] object-cover object-top"
              />
            ) : (
              <Image src={poster} alt={label} fill sizes="(min-width: 640px) 22rem, 60vw" className="object-cover object-top" />
            )}
          </ArchFrame>
        </div>

        {!started && (
          <button
            type="button"
            onClick={start}
            className="group absolute inset-0 z-[2] flex flex-col items-center justify-center gap-4"
          >
            <span className="sp-hotspot-dot flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-gold-200 to-gold-500 text-plum-950 shadow-[0_0_40px_rgb(226_200_141/0.6)] transition-transform duration-500 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-beige-50 sm:h-24 sm:w-24">
              <Icon name="play" size={30} className="translate-x-0.5" />
            </span>
            <span className="rounded-full bg-plum-950/60 px-4 py-1.5 font-accent text-beige-50 backdrop-blur-sm">
              Play the {title.toLowerCase()}
            </span>
          </button>
        )}
      </ArchFrame>

      {started && (
        <div className="mx-auto mt-5 flex max-w-xl items-center gap-4 rounded-full border border-gold-300/30 bg-plum-900/70 px-4 py-2.5 text-beige-100">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-300 text-plum-950 transition-colors hover:bg-gold-200"
          >
            <Icon name={playing ? "pause" : "play"} size={16} />
          </button>
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <span className="sr-only">Seek</span>
            <input
              type="range"
              min={0}
              max={length || 1}
              step={0.1}
              value={now}
              onChange={(e) => {
                const v = video.current;
                if (v) v.currentTime = Number(e.target.value);
              }}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-gold-400"
            />
          </label>
          <span className="shrink-0 text-sm tabular-nums text-beige-200/80" aria-hidden="true">
            {time(now)} / {time(length)}
          </span>
          <button
            type="button"
            onClick={() => {
              const v = video.current;
              if (!v) return;
              v.currentTime = 0;
              v.play().catch(() => setPlaying(false));
            }}
            aria-label="Restart video"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-beige-50/25 transition-colors hover:border-gold-300 sm:flex"
          >
            <Icon name="arrowDown" size={16} className="rotate-180" />
          </button>
        </div>
      )}
      <p className="mt-4 text-center text-sm text-beige-200/60">Silent footage · {label}</p>
    </div>
  );
}
