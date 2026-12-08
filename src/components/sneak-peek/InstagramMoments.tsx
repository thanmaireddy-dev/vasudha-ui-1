"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { instagram } from "@/data/sneakPeek";
import { archPath } from "./ArchFrame";

/**
 * Public posts from the hotel's Instagram, through Instagram's official embed.
 * Nothing loads from Instagram until the visitor asks (speed and privacy), and every
 * post links straight to Instagram either way.
 */
export function InstagramMoments() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-gold-300">From Instagram</p>
          <h3 className="display mt-3 text-4xl text-beige-50 sm:text-5xl">
            Moments from <em className="text-gold-sheen">@{instagram.handle}</em>
          </h3>
        </div>
        <a
          href={instagram.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start font-accent text-gold-200 uppercase transition-colors hover:text-gold-300 md:self-auto"
        >
          Follow on Instagram <Icon name="arrow" size={15} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {instagram.posts.map((p) => (
          <li key={p.code} className="relative">
            {show ? (
              <iframe
                src={`https://www.instagram.com/p/${p.code}/embed/`}
                title={`Instagram ${p.kind.toLowerCase()} from @${instagram.handle}: ${p.title}`}
                loading="lazy"
                className="h-[36rem] w-full animate-[fadein_0.6s_ease-out] rounded-2xl border border-gold-300/30 bg-white"
              />
            ) : (
              <div className="relative flex h-72 flex-col justify-end overflow-hidden rounded-b-2xl p-7">
                <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <path d={archPath("ogee", 1.2)} fill="rgb(61 20 48 / 0.65)" stroke="#e2c88d" strokeOpacity="0.6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="relative">
                  <p className="font-accent text-gold-300">{p.kind} · {p.date}</p>
                  <p className="mt-2 font-display text-2xl text-beige-50">{p.title}</p>
                  <a
                    href={`https://www.instagram.com/p/${p.code}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-gold-200 underline-offset-4 hover:underline"
                  >
                    View on Instagram <Icon name="arrow" size={14} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {!show && (
        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setShow(true)}
            className="inline-flex items-center gap-3 rounded-full border border-gold-300/60 px-7 py-3.5 font-accent text-gold-200 transition-all duration-500 hover:bg-gold-300 hover:text-plum-950"
          >
            Show the posts here
          </button>
          <p className="max-w-md text-sm text-beige-200/60">
            Loads the posts from Instagram, which may set its own cookies.
          </p>
        </div>
      )}
    </div>
  );
}
