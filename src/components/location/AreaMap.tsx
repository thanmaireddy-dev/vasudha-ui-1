"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

const EMBED =
  "https://www.google.com/maps?q=Vasudha+Stay+Inn,+Karimnagar+Road,+Jagtial,+Telangana&output=embed";

/**
 * An illustrated area guide (instant, no third-party requests) with a button that swaps in
 * the interactive Google map on demand. Keeps Lighthouse scores and privacy intact.
 */
export function AreaMap() {
  const [live, setLive] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-beige-200 bg-beige-100 shadow-soft">
      <div className="relative aspect-[4/3] sm:aspect-[16/10]">
        {live ? (
          <iframe
            src={EMBED}
            title="Map showing Vasudha Stay Inn on Karimnagar Road, Jagtial"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <>
            <svg
              viewBox="0 0 800 500"
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-labelledby="map-t map-d"
              preserveAspectRatio="xMidYMid slice"
            >
              <title id="map-t">Area guide, not to scale</title>
              <desc id="map-d">
                Vasudha Stay Inn sits on Karimnagar Road, with the Integrated Collector Office directly
                opposite and the Ganesh Temple next door.
              </desc>
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="#dccbb3" strokeWidth="0.6" />
                </pattern>
                <linearGradient id="road" x1="0" x2="1">
                  <stop offset="0" stopColor="#f0dfb8" />
                  <stop offset="1" stopColor="#e2c88d" />
                </linearGradient>
              </defs>
              <rect width="800" height="500" fill="#f6efe4" />
              <rect width="800" height="500" fill="url(#grid)" />
              {/* green patches */}
              <ellipse cx="110" cy="90" rx="90" ry="55" fill="#e7e3cf" />
              <ellipse cx="690" cy="420" rx="120" ry="60" fill="#e7e3cf" />
              {/* side streets */}
              <path d="M180 0 L240 500" stroke="#ece1d0" strokeWidth="18" />
              <path d="M600 0 L560 500" stroke="#ece1d0" strokeWidth="18" />
              {/* Karimnagar Road */}
              <path d="M-20 300 C 200 270, 420 250, 820 210" stroke="url(#road)" strokeWidth="34" fill="none" strokeLinecap="round" />
              <path d="M-20 300 C 200 270, 420 250, 820 210" stroke="#fcf8f2" strokeWidth="1.5" strokeDasharray="12 12" fill="none" />
              <text x="560" y="205" fill="#765820" fontSize="13" letterSpacing="4" fontFamily="var(--font-jost)" transform="rotate(-6 560 205)">
                KARIMNAGAR ROAD
              </text>

              {/* Collector office (opposite, north side) */}
              <rect x="360" y="140" width="130" height="70" rx="8" fill="#ece1d0" stroke="#c4ae90" />
              <text x="425" y="170" textAnchor="middle" fill="#371833" fontSize="13" fontFamily="var(--font-jost)">Integrated</text>
              <text x="425" y="188" textAnchor="middle" fill="#371833" fontSize="13" fontFamily="var(--font-jost)">Collector Office</text>

              {/* Ganesh temple (adjacent) */}
              <rect x="510" y="300" width="96" height="62" rx="8" fill="#f8e7e6" stroke="#e2b1b8" />
              <path d="M558 300 l-16 -18 h32 z" fill="#e2b1b8" />
              <text x="558" y="336" textAnchor="middle" fill="#371833" fontSize="13" fontFamily="var(--font-jost)">Ganesh Temple</text>

              {/* The hotel */}
              <g>
                <circle cx="440" cy="330" r="46" fill="#cfa962" opacity="0.18">
                  <animate attributeName="r" values="34;54;34" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.35;0.05;0.35" dur="3s" repeatCount="indefinite" />
                </circle>
                <rect x="380" y="292" width="120" height="76" rx="10" fill="#261024" />
                <path d="M422 312 l18 30 l18 -30" fill="none" stroke="#e2c88d" strokeWidth="3" />
                <text x="440" y="358" textAnchor="middle" fill="#f6efe4" fontSize="12" letterSpacing="2" fontFamily="var(--font-jost)">VASUDHA</text>
              </g>
              <text x="24" y="476" fill="#66545f" fontSize="12" fontFamily="var(--font-jost)">Area guide · not to scale</text>
            </svg>
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-auto">
              <button
                type="button"
                onClick={() => setLive(true)}
                className="inline-flex items-center gap-2 rounded-full bg-plum-900 px-5 py-3 text-[0.72rem] font-medium tracking-[0.18em] text-beige-50 uppercase shadow-soft transition-colors hover:bg-plum-700"
              >
                <Icon name="pin" size={16} className="text-gold-300" /> Load interactive map
              </button>
            </div>
          </>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige-200 bg-beige-50 px-6 py-4 text-sm">
        <p className="text-muted">
          {live ? "Map data © Google." : "The interactive map loads from Google Maps."}
        </p>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-plum-900 hover:text-plum-600"
        >
          Open in Google Maps <Icon name="arrow" size={14} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
