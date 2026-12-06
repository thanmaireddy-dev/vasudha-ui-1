"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

const today = () => new Date().toISOString().slice(0, 10);
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Ivory booking bar from the reference video. Hands dates and guests to /booking as query params. */
export function BookingBar({
  title = "Signature Suite",
  subtitle = "Your private retreat",
  room,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  room?: string;
  className?: string;
}) {
  const router = useRouter();
  const id = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    const q = new URLSearchParams({ guests });
    if (checkIn) q.set("checkin", checkIn);
    if (checkOut) q.set("checkout", checkOut);
    if (room) q.set("room", room);
    router.push(`/booking?${q}`);
  };

  const field =
    "date-field w-full rounded-lg border border-beige-300 bg-beige-50 px-3 py-2.5 text-sm text-ink transition-colors hover:border-gold-500 focus:border-gold-500";

  return (
    <form
      onSubmit={submit}
      aria-label="Check availability"
      noValidate
      className={`grid grid-cols-2 gap-3 rounded-2xl border border-gold-300/50 bg-beige-100/95 p-5 shadow-soft backdrop-blur-md sm:p-6 lg:grid-cols-[auto_1fr_1fr_8.5rem_auto] lg:items-end lg:gap-5 ${className}`}
    >
      <div className="col-span-2 lg:col-span-1 lg:border-r lg:border-beige-300 lg:pr-6">
        <p className="display text-2xl whitespace-nowrap text-plum-900 sm:text-3xl">{title}</p>
        <p className="eyebrow mt-1 text-[0.62rem] text-muted lg:whitespace-nowrap">{subtitle}</p>
      </div>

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
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={field}
        />
      </div>
      <div className="col-span-2 lg:col-span-1">
        <label htmlFor={`${id}-g`} className="eyebrow mb-1.5 block text-[0.6rem] text-muted">
          Guests
        </label>
        <select
          id={`${id}-g`}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className={field}
        >
          {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="group col-span-2 inline-flex items-center justify-center gap-3 rounded-lg bg-plum-900 lg:col-span-1 px-6 py-3 font-display text-lg text-beige-50 transition-colors duration-500 hover:bg-plum-700"
      >
        Book your stay
        <Icon
          name="arrow"
          size={17}
          className="text-gold-300 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
        />
      </button>

      <p
        id={`${id}-err`}
        role="alert"
        className="col-span-2 text-sm text-rose-500 empty:hidden lg:col-span-5"
      >
        {error}
      </p>
    </form>
  );
}
