"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { rooms, formatPrice, type Room } from "@/data/rooms";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";

type Filter = "all" | Room["id"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All rooms" },
  { id: "deluxe", label: "Deluxe" },
  { id: "executive", label: "Executive" },
  { id: "suite", label: "Suite" },
];

/** Type filter + guest filter over the three room categories, as large editorial rows. */
export function RoomsExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [guests, setGuests] = useState(1);

  const fitting = rooms.filter((r) => r.maxGuests >= guests);
  const shown = fitting.filter((r) => filter === "all" || r.id === filter);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-beige-200 pb-8 md:flex-row md:items-end md:justify-between">
        <div role="group" aria-label="Filter by room type" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className="rounded-full border border-plum-900/15 px-5 py-2.5 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all duration-500 ease-luxe hover:border-plum-900/50 aria-pressed:border-plum-900 aria-pressed:bg-plum-900 aria-pressed:text-beige-50"
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="guest-filter" className="eyebrow text-[0.62rem] text-muted">
            Guests
          </label>
          <select
            id="guest-filter"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="rounded-full border border-beige-300 bg-beige-50 px-4 py-2.5 text-sm text-ink hover:border-gold-500"
          >
            <option value={1}>Any</option>
            <option value={2}>2 guests</option>
            <option value={3}>3 guests</option>
            <option value={4}>4 guests</option>
          </select>
        </div>
      </div>

      <div className="mt-6 text-sm text-muted" aria-live="polite">
        {shown.length > 0 ? (
          <p>{`${shown.length} room ${shown.length === 1 ? "type" : "types"} to make yourself at home`}</p>
        ) : fitting.length > 0 ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-100/60 px-5 py-4 text-plum-900">
            The {rooms.find((r) => r.id === filter)?.name} sleeps up to{" "}
            {rooms.find((r) => r.id === filter)?.maxGuests}.{" "}
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="font-medium underline decoration-gold-400 underline-offset-4 hover:text-plum-600"
            >
              Show rooms for {guests} guests
            </button>
          </p>
        ) : (
          <p>No single room fits that many guests. Ask us about connecting rooms.</p>
        )}
      </div>

      <ul className="mt-10 space-y-20 sm:space-y-28">
        {shown.map((r, i) => (
          <li key={r.id}>
            <RoomRow room={r} flip={i % 2 === 1} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function RoomRow({ room: r, flip }: { room: Room; flip: boolean }) {
  return (
    <article
      aria-labelledby={`room-${r.id}`}
      className="grid animate-[fadein_0.7s_ease-out] items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <TiltCard className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
          <Image
            src={r.image}
            alt={r.imageAlt}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-105"
          />
        </TiltCard>
        <div
          className={`absolute -bottom-6 hidden w-40 overflow-hidden rounded-2xl border-4 border-beige-50 shadow-soft sm:block ${
            flip ? "-left-6" : "-right-6"
          }`}
        >
          <div className="relative aspect-[4/3]">
            <Image src={r.detailImage} alt="" fill sizes="160px" className="object-cover" />
          </div>
        </div>
      </div>

      <div className={flip ? "lg:order-1" : ""}>
        <p className="eyebrow text-gold-700">{r.eyebrow}</p>
        <h2 id={`room-${r.id}`} className="display mt-4 text-5xl text-plum-900 sm:text-6xl">
          {r.name}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted">
          <li className="inline-flex items-center gap-2">
            <Icon name="user" size={17} className="text-gold-500" /> {r.guests}
          </li>
          <li className="inline-flex items-center gap-2">
            <Icon name="bed" size={17} className="text-gold-500" /> {r.bed}
          </li>
          <li className="inline-flex items-center gap-2">
            <Icon name="wifi" size={17} className="text-gold-500" /> Free Wi-Fi
          </li>
          <li className="inline-flex items-center gap-2">
            <Icon name="snowflake" size={17} className="text-gold-500" /> AC
          </li>
        </ul>
        <p className="mt-6 text-lg leading-relaxed text-muted">{r.summary}</p>
        <p className="mt-3 text-sm text-rose-500">{r.idealFor}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-beige-200 pt-7">
          <p className="text-muted">
            From <span className="display text-4xl text-plum-900">{formatPrice(r.price)}</span> / night
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/rooms/${r.id}`}
              className="group inline-flex items-center gap-2 rounded-full bg-plum-900 px-6 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-beige-50 uppercase transition-colors duration-500 hover:bg-plum-700"
            >
              View room
              <span className="sr-only">: {r.name}</span>
              <Icon name="arrow" size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/booking?room=${r.id}`}
              className="inline-flex items-center rounded-full border border-plum-900/25 px-6 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all duration-500 hover:border-gold-500 hover:bg-gold-300"
            >
              Book<span className="sr-only"> the {r.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
