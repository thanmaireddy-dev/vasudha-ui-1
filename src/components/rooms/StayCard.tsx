"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { formatPrice, type Room } from "@/data/rooms";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

const today = () => new Date().toISOString().slice(0, 10);
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const nightsBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86_400_000);

/** Sticky reservation card with a live price estimate (mock: no availability check). */
export function StayCard({ room }: { room: Room }) {
  const id = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(Math.min(2, room.maxGuests));

  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const invalid = !!checkIn && !!checkOut && nights < 1;

  const q = new URLSearchParams({ room: room.id, guests: String(guests) });
  if (checkIn) q.set("checkin", checkIn);
  if (checkOut && !invalid) q.set("checkout", checkOut);

  const field =
    "date-field w-full rounded-lg border border-beige-300 bg-beige-50 px-3 py-2.5 text-sm text-ink transition-colors hover:border-gold-500";

  return (
    <aside
      aria-labelledby={`${id}-h`}
      className="rounded-[1.6rem] border border-gold-300/60 bg-beige-50 p-5 shadow-soft sm:p-7"
    >
      <h2 id={`${id}-h`} className="sr-only">
        Reserve the {room.name}
      </h2>
      <p className="text-muted">
        From <span className="display text-4xl text-plum-900">{formatPrice(room.price)}</span> / night
      </p>

      <div className="mt-6 grid gap-3 min-[380px]:grid-cols-2">
        <div>
          <label htmlFor={`${id}-in`} className="eyebrow mb-1.5 block text-[0.6rem] text-muted">
            Check-in
          </label>
          <input
            id={`${id}-in`}
            type="date"
            min={today()}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (!checkOut || checkOut <= e.target.value) setCheckOut(addDays(e.target.value, 1));
            }}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-out`} className="eyebrow mb-1.5 block text-[0.6rem] text-muted">
            Check-out
          </label>
          <input
            id={`${id}-out`}
            type="date"
            min={checkIn ? addDays(checkIn, 1) : today()}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={invalid ? `${id}-err` : undefined}
            className={`${field} aria-invalid:border-rose-500`}
          />
        </div>
        <div className="min-[380px]:col-span-2">
          <label htmlFor={`${id}-g`} className="eyebrow mb-1.5 block text-[0.6rem] text-muted">
            Guests
          </label>
          <select
            id={`${id}-g`}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={field}
          >
            {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {invalid && (
        <p id={`${id}-err`} role="alert" className="mt-3 text-sm text-rose-500">
          Check-out must be at least one night after check-in.
        </p>
      )}

      <div className="mt-6 border-t border-beige-200 pt-5" aria-live="polite">
        {nights > 0 ? (
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between text-muted">
              <dt>
                {formatPrice(room.price)} × {nights} {nights === 1 ? "night" : "nights"}
              </dt>
              <dd>{formatPrice(room.price * nights)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>Taxes &amp; fees</dt>
              <dd>Shown at checkout</dd>
            </div>
            <div className="flex justify-between pt-2 font-medium text-plum-900">
              <dt>Estimated total</dt>
              <dd className="display text-2xl">{formatPrice(room.price * nights)}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted">Pick your dates to see an estimated total.</p>
        )}
      </div>

      <Link
        href={`/booking?${q}`}
        aria-disabled={invalid}
        onClick={(e) => invalid && e.preventDefault()}
        className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-gold-300 via-gold-400 to-gold-300 bg-[length:200%_100%] bg-left py-4 text-[0.78rem] font-medium tracking-[0.2em] text-plum-950 uppercase shadow-[0_10px_30px_-12px_rgb(207_169_98/0.8)] transition-all duration-500 hover:bg-right aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
      >
        Reserve this room
        <Icon name="arrow" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
      </Link>
      <p className="mt-4 text-center text-xs text-muted">No payment taken on this page.</p>

      <div className="mt-6 flex items-center justify-center gap-4 border-t border-beige-200 pt-5 text-sm">
        <a href={site.phone.href} className="inline-flex items-center gap-1.5 text-plum-900 hover:text-plum-600">
          <Icon name="phone" size={15} className="text-gold-500" /> Call
        </a>
        <span aria-hidden="true" className="text-beige-300">|</span>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-plum-900 hover:text-plum-600">
          <Icon name="chat" size={15} className="text-gold-500" /> WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}
