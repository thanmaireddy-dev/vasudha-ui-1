"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { rooms, formatPrice, type Room } from "@/data/rooms";
import { site } from "@/data/site";
import { Field, controlClass, describedBy, type FieldState } from "@/components/forms/Field";
import { Icon } from "@/components/ui/Icon";
import { addDaysISO, formatDate, nightsBetween, todayISO, validators } from "@/lib/validation";

const STEPS = ["Dates & guests", "Choose your room", "Guest details", "Payment option", "Confirmation"] as const;
const MAX_GUESTS_PER_ROOM = Math.max(...rooms.map((r) => r.maxGuests));

type Stay = { checkIn: string; checkOut: string; guests: number; rooms: number };
type Guest = { name: string; phone: string; email: string; arrival: string; requests: string };

/* ------------------------------------------------------------------ */

function stayErrors(s: Stay) {
  const e: Partial<Record<"checkIn" | "checkOut" | "guests", string>> = {};
  if (!s.checkIn) e.checkIn = "Choose your check-in date.";
  else if (s.checkIn < todayISO()) e.checkIn = "Check-in can't be in the past.";
  if (!s.checkOut) e.checkOut = "Choose your check-out date.";
  else if (s.checkIn && nightsBetween(s.checkIn, s.checkOut) < 1)
    e.checkOut = "Check-out must be at least one night after check-in.";
  else if (s.checkIn && nightsBetween(s.checkIn, s.checkOut) > 30)
    e.checkOut = "For stays longer than 30 nights, please contact us about extended-stay rates.";
  if (s.guests > s.rooms * MAX_GUESTS_PER_ROOM)
    e.guests = `${s.guests} guests need at least ${Math.ceil(s.guests / MAX_GUESTS_PER_ROOM)} rooms.`;
  return e;
}

const fits = (r: Room, s: Stay) => s.guests <= r.maxGuests * s.rooms;

/* ------------------------------------------------------------------ */

/** Query values handed over by the booking bar or a room page (read on the server). */
export type BookingQuery = { checkin?: string; checkout?: string; guests?: string; room?: string };
type Query = { get(name: string): string | null };

export function BookingFlow({ query = {} }: { query?: BookingQuery }) {
  const params: Query = { get: (k) => query[k as keyof BookingQuery] ?? null };
  return <BookingFlowView params={params} />;
}

function BookingFlowView({ params }: { params: Query }) {

  // Seed state from the query string once (from the booking bar or a room page).
  const [init] = useState(() => {
    const ci = params.get("checkin") ?? "";
    const co = params.get("checkout") ?? "";
    const g = Math.min(20, Math.max(1, Number(params.get("guests")) || 2));
    const stay: Stay = { checkIn: ci, checkOut: co, guests: g, rooms: Math.max(1, Math.ceil(g / MAX_GUESTS_PER_ROOM)) };
    const roomId = rooms.find((r) => r.id === params.get("room"))?.id ?? null;
    const datesOk = Object.keys(stayErrors(stay)).length === 0;
    return { stay, roomId, step: datesOk ? 1 : 0 };
  });

  const [step, setStep] = useState(init.step);
  const [stay, setStay] = useState<Stay>(init.stay);
  const [roomId, setRoomId] = useState<Room["id"] | null>(init.roomId);
  const [guest, setGuest] = useState<Guest>({ name: "", phone: "", email: "", arrival: "", requests: "" });
  const [payment, setPayment] = useState<"hotel" | "online">("hotel");
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState<Record<number, boolean>>({});
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorTick, setErrorTick] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const room = rooms.find((r) => r.id === roomId) ?? null;
  const nights = stay.checkIn && stay.checkOut ? Math.max(0, nightsBetween(stay.checkIn, stay.checkOut)) : 0;
  const total = room ? room.price * nights * stay.rooms : 0;

  /* ---------- step validation ---------- */
  const sErr = stayErrors(stay);
  const roomErr = !room ? "Please choose a room to continue." : !fits(room, stay) ? `The ${room.name} sleeps up to ${room.maxGuests} per room. Choose another room or add rooms.` : "";
  const gErr = {
    name: validators.name(guest.name),
    phone: validators.phone(guest.phone),
    email: validators.email(guest.email, true),
    requests: guest.requests.length > 500 ? "Please keep requests under 500 characters." : "",
  };
  const payErr = agree ? "" : "Please confirm you have read the hotel policies.";

  const stepValid = [
    Object.keys(sErr).length === 0,
    !roomErr,
    !gErr.name && !gErr.phone && !gErr.email && !gErr.requests,
    !payErr,
  ];

  const next = (e?: FormEvent) => {
    e?.preventDefault();
    setTried((t) => ({ ...t, [step]: true }));
    if (!stepValid[step]) {
      setErrorTick((n) => n + 1);
      return;
    }
    if (step === 3) {
      setSubmitting(true);
      window.setTimeout(() => {
        const code = Math.random().toString(36).slice(2, 8).toUpperCase();
        setReference(`VSI-${code}`);
        setSubmitting(false);
        setStep(4);
      }, 1300);
      return;
    }
    setStep((s) => s + 1);
  };

  // After a failed "Continue", move focus to the first invalid control once errors have rendered.
  useEffect(() => {
    if (!errorTick) return;
    const bad = topRef.current?.querySelector<HTMLElement>(
      "[aria-invalid='true'], [data-error='true'], [role='alert']",
    );
    if (bad?.getAttribute("role") === "alert") bad.setAttribute("tabindex", "-1");
    bad?.focus();
  }, [errorTick]);

  const back = () => setStep((s) => Math.max(0, s - 1));
  const st = (show: boolean, err?: string): FieldState => (show && err ? "error" : show ? "valid" : "idle");

  /* ---------- render ---------- */
  return (
    <div ref={topRef} className="scroll-mt-28">
      <Stepper step={step} onJump={(i) => i < step && step < 4 && setStep(i)} />

      <div className={`mt-12 grid gap-10 ${step < 4 ? "lg:grid-cols-[1fr_22rem]" : ""} lg:gap-14`}>
        <div>
          {/* ---------------- 1. Dates & guests ---------------- */}
          {step === 0 && (
            <StepShell n={0} headingRef={headingRef} title="When are you staying?" text="Choose your dates and party size. You can change them later.">
              <form onSubmit={next} noValidate className="grid gap-6 sm:grid-cols-2">
                <Field id="bk-in" label="Check-in date" required error={sErr.checkIn} state={st(!!tried[0] || !!stay.checkIn, sErr.checkIn)}>
                  <input
                    id="bk-in"
                    type="date"
                    min={todayISO()}
                    value={stay.checkIn}
                    onChange={(e) => {
                      const v = e.target.value;
                      setStay((s) => ({ ...s, checkIn: v, checkOut: !s.checkOut || s.checkOut <= v ? addDaysISO(v, 1) : s.checkOut }));
                    }}
                    aria-required="true"
                    aria-invalid={!!tried[0] && !!sErr.checkIn}
                    aria-describedby={describedBy("bk-in", tried[0] && sErr.checkIn ? "error" : "idle")}
                    className={`date-field ${controlClass(st(!!tried[0], sErr.checkIn))}`}
                  />
                </Field>
                <Field id="bk-out" label="Check-out date" required error={sErr.checkOut} state={st(!!tried[0] || !!stay.checkOut, sErr.checkOut)}>
                  <input
                    id="bk-out"
                    type="date"
                    min={stay.checkIn ? addDaysISO(stay.checkIn, 1) : todayISO()}
                    value={stay.checkOut}
                    onChange={(e) => setStay((s) => ({ ...s, checkOut: e.target.value }))}
                    aria-required="true"
                    aria-invalid={(!!tried[0] || !!stay.checkOut) && !!sErr.checkOut}
                    aria-describedby={describedBy("bk-out", (tried[0] || stay.checkOut) && sErr.checkOut ? "error" : "idle")}
                    className={`date-field ${controlClass(st(!!tried[0] || !!stay.checkOut, sErr.checkOut))}`}
                  />
                </Field>
                <Field id="bk-guests" label="Total guests" required error={sErr.guests} state={sErr.guests ? "error" : "idle"}>
                  <select
                    id="bk-guests"
                    value={stay.guests}
                    onChange={(e) => setStay((s) => ({ ...s, guests: Number(e.target.value) }))}
                    aria-invalid={!!sErr.guests}
                    aria-describedby={describedBy("bk-guests", sErr.guests ? "error" : "idle")}
                    className={controlClass(sErr.guests ? "error" : "idle")}
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="bk-rooms" label="Rooms" required hint="Up to 5 rooms in one category.">
                  <select
                    id="bk-rooms"
                    value={stay.rooms}
                    onChange={(e) => setStay((s) => ({ ...s, rooms: Number(e.target.value) }))}
                    aria-describedby="bk-rooms-hint"
                    className={controlClass()}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Room" : "Rooms"}
                      </option>
                    ))}
                  </select>
                </Field>
                {nights > 0 && !sErr.checkOut && (
                  <p className="rounded-xl bg-rose-100/70 px-4 py-3 text-sm text-plum-900 sm:col-span-2" aria-live="polite">
                    {nights} {nights === 1 ? "night" : "nights"} · {formatDate(stay.checkIn)} → {formatDate(stay.checkOut)}
                  </p>
                )}
                <Actions className="sm:col-span-2" primary="Search rooms" />
              </form>
            </StepShell>
          )}

          {/* ---------------- 2. Room ---------------- */}
          {step === 1 && (
            <StepShell n={1} headingRef={headingRef} title="Choose your room" text={`${stay.guests} ${stay.guests === 1 ? "guest" : "guests"} · ${stay.rooms} ${stay.rooms === 1 ? "room" : "rooms"} · ${nights} ${nights === 1 ? "night" : "nights"}`}>
              <form onSubmit={next} noValidate>
                <fieldset>
                  <legend className="sr-only">Room category</legend>
                  <div className="space-y-4">
                    {rooms.map((r) => {
                      const ok = fits(r, stay);
                      const selected = roomId === r.id;
                      return (
                        <label
                          key={r.id}
                          className={`group relative grid cursor-pointer gap-5 overflow-hidden rounded-[1.4rem] border bg-beige-50 p-4 transition-all duration-500 ease-luxe sm:grid-cols-[12rem_1fr_auto] sm:items-center has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-400 ${
                            selected ? "border-gold-400 shadow-glow" : "border-beige-200 hover:border-gold-400/60"
                          } ${ok ? "" : "opacity-60"}`}
                        >
                          <input
                            type="radio"
                            name="room"
                            value={r.id}
                            checked={selected}
                            onChange={() => setRoomId(r.id)}
                            className="sr-only"
                            data-error={tried[1] && !!roomErr && selected ? "true" : undefined}
                            aria-describedby={`${r.id}-fit`}
                          />
                          <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[4/3]">
                            <Image src={r.image} alt="" fill sizes="(min-width:640px) 12rem, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                          </div>
                          <div>
                            <p className="display text-3xl text-plum-900">{r.name}</p>
                            <p className="mt-1 text-sm text-muted">
                              {r.guests} per room · {r.bed} · Free Wi-Fi · AC
                            </p>
                            <p className="mt-2 text-sm text-muted">{r.summary}</p>
                            <p id={`${r.id}-fit`} className={`mt-2 text-xs ${ok ? "text-gold-700" : "text-rose-500"}`}>
                              {ok
                                ? `Fits your party of ${stay.guests}`
                                : `Sleeps ${r.maxGuests} per room: add rooms for ${stay.guests} guests`}
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                            <p className="text-right text-sm text-muted">
                              <span className="display block text-3xl text-plum-900">{formatPrice(r.price)}</span>
                              per night
                            </p>
                            <span
                              aria-hidden="true"
                              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 ${
                                selected ? "border-gold-400 bg-gold-300 text-plum-950" : "border-plum-900/20 text-transparent"
                              }`}
                            >
                              <Icon name="check" size={16} />
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {tried[1] && roomErr && (
                  <p role="alert" className="mt-5 rounded-xl border border-rose-300 bg-rose-100/70 px-4 py-3 text-sm text-rose-500">
                    {roomErr}{" "}
                    {room && !fits(room, stay) && (
                      <button type="button" onClick={back} className="font-medium text-plum-900 underline underline-offset-2">
                        Change rooms
                      </button>
                    )}
                  </p>
                )}
                <Actions onBack={back} primary="Continue" />
              </form>
            </StepShell>
          )}

          {/* ---------------- 3. Guest details ---------------- */}
          {step === 2 && (
            <StepShell n={2} headingRef={headingRef} title="Who's staying?" text="We'll use these details to confirm your booking.">
              <form onSubmit={next} noValidate className="grid gap-6 sm:grid-cols-2">
                <Field id="bk-name" label="Full name" required error={gErr.name} state={st(!!tried[2] || guest.name.length > 1, gErr.name)} className="sm:col-span-2">
                  <input
                    id="bk-name"
                    autoComplete="name"
                    value={guest.name}
                    onChange={(e) => setGuest((g) => ({ ...g, name: e.target.value }))}
                    aria-required="true"
                    aria-invalid={!!tried[2] && !!gErr.name}
                    aria-describedby={describedBy("bk-name", tried[2] && gErr.name ? "error" : "idle")}
                    className={controlClass(st(!!tried[2] || guest.name.length > 1, gErr.name))}
                    placeholder="As on your photo ID"
                  />
                </Field>
                <Field id="bk-phone" label="Mobile number" required error={gErr.phone} state={st(!!tried[2], gErr.phone)}>
                  <input
                    id="bk-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={guest.phone}
                    onChange={(e) => setGuest((g) => ({ ...g, phone: e.target.value }))}
                    aria-required="true"
                    aria-invalid={!!tried[2] && !!gErr.phone}
                    aria-describedby={describedBy("bk-phone", tried[2] && gErr.phone ? "error" : "idle")}
                    className={controlClass(st(!!tried[2], gErr.phone))}
                    placeholder="98xxx xxxxx"
                  />
                </Field>
                <Field id="bk-email" label="Email" required error={gErr.email} state={st(!!tried[2], gErr.email)}>
                  <input
                    id="bk-email"
                    type="email"
                    autoComplete="email"
                    value={guest.email}
                    onChange={(e) => setGuest((g) => ({ ...g, email: e.target.value }))}
                    aria-required="true"
                    aria-invalid={!!tried[2] && !!gErr.email}
                    aria-describedby={describedBy("bk-email", tried[2] && gErr.email ? "error" : "idle")}
                    className={controlClass(st(!!tried[2], gErr.email))}
                    placeholder="For your confirmation"
                  />
                </Field>
                <Field id="bk-arrival" label="Expected arrival" hint={`Check-in from ${site.checkIn}.`}>
                  <select
                    id="bk-arrival"
                    value={guest.arrival}
                    onChange={(e) => setGuest((g) => ({ ...g, arrival: e.target.value }))}
                    aria-describedby="bk-arrival-hint"
                    className={controlClass()}
                  >
                    <option value="">I&rsquo;m not sure yet</option>
                    <option>Before 12:00 PM (early check-in request)</option>
                    <option>12:00 PM – 3:00 PM</option>
                    <option>3:00 PM – 6:00 PM</option>
                    <option>6:00 PM – 9:00 PM</option>
                    <option>After 9:00 PM</option>
                  </select>
                </Field>
                <Field
                  id="bk-req"
                  label="Special requests"
                  error={gErr.requests}
                  state={gErr.requests ? "error" : "idle"}
                  hint={`${guest.requests.length} / 500`}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="bk-req"
                    rows={3}
                    value={guest.requests}
                    onChange={(e) => setGuest((g) => ({ ...g, requests: e.target.value }))}
                    aria-invalid={!!gErr.requests}
                    aria-describedby={describedBy("bk-req", gErr.requests ? "error" : "idle", true)}
                    className={`${controlClass(gErr.requests ? "error" : "idle")} resize-y`}
                    placeholder="Extra bedding, a quiet room, an anniversary…"
                  />
                </Field>
                <Actions className="sm:col-span-2" onBack={back} primary="Continue to payment" />
              </form>
            </StepShell>
          )}

          {/* ---------------- 4. Payment option ---------------- */}
          {step === 3 && (
            <StepShell n={3} headingRef={headingRef} title="How would you like to pay?" text="No card details are collected on this site.">
              <form onSubmit={next} noValidate>
                <fieldset>
                  <legend className="sr-only">Payment option</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {(
                      [
                        { id: "hotel", title: "Pay at the hotel", text: "Settle your bill at check-out by cash, card or UPI.", icon: "bell" },
                        { id: "online", title: "Pay online", text: "We'll send a secure payment link to your phone and email.", icon: "shield" },
                      ] as const
                    ).map((p) => (
                      <label
                        key={p.id}
                        className={`relative flex cursor-pointer flex-col gap-3 rounded-[1.4rem] border bg-beige-50 p-6 transition-all duration-500 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-400 ${
                          payment === p.id ? "border-gold-400 shadow-glow" : "border-beige-200 hover:border-gold-400/60"
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={p.id}
                          checked={payment === p.id}
                          onChange={() => setPayment(p.id)}
                          className="sr-only"
                        />
                        <span className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 text-gold-700">
                            <Icon name={p.icon} size={20} />
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-5 w-5 rounded-full border-2 transition-all ${payment === p.id ? "border-plum-900 bg-plum-900 shadow-[inset_0_0_0_3px_#fcf8f2]" : "border-plum-900/30"}`}
                          />
                        </span>
                        <span className="display text-2xl text-plum-900">{p.title}</span>
                        <span className="text-sm text-muted">{p.text}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-8 rounded-2xl border border-beige-200 bg-beige-100/60 p-5">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      aria-invalid={!!tried[3] && !!payErr}
                      aria-describedby={tried[3] && payErr ? "bk-agree-err" : undefined}
                      className="mt-1 h-5 w-5 shrink-0 accent-plum-900"
                    />
                    <span className="text-sm text-plum-900">
                      I&rsquo;ve read the{" "}
                      <Link href="/policies" target="_blank" className="underline decoration-gold-400 underline-offset-4 hover:text-plum-600">
                        hotel policies<span className="sr-only"> (opens in a new tab)</span>
                      </Link>{" "}
                      and will bring a valid photo ID for every guest.
                    </span>
                  </label>
                  {tried[3] && payErr && (
                    <p id="bk-agree-err" role="alert" className="mt-3 text-sm text-rose-500">
                      {payErr}
                    </p>
                  )}
                </div>
                <Actions onBack={back} primary={submitting ? "Confirming…" : "Confirm booking"} busy={submitting} />
              </form>
            </StepShell>
          )}

          {/* ---------------- 5. Confirmation ---------------- */}
          {step === 4 && room && (
            <Confirmation
              headingRef={headingRef}
              reference={reference}
              room={room}
              stay={stay}
              nights={nights}
              total={total}
              guest={guest}
              payment={payment}
            />
          )}
        </div>

        {step < 4 && (
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Summary room={room} stay={stay} nights={nights} total={total} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================== */

function Stepper({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  return (
    <nav aria-label="Booking progress">
      <ol className="grid grid-cols-5 gap-2">
        {STEPS.map((label, i) => {
          const done = i < step;
          const current = i === step;
          const inner = (
            <>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-lg transition-all duration-500 ${
                  current
                    ? "border-gold-400 bg-gold-300 text-plum-950 shadow-glow"
                    : done
                      ? "border-plum-900 bg-plum-900 text-gold-200"
                      : "border-plum-900/20 text-muted"
                }`}
              >
                {done ? <Icon name="check" size={16} /> : `0${i + 1}`}
              </span>
              <span className={`mt-3 hidden text-center text-xs tracking-[0.12em] uppercase sm:block ${current ? "text-plum-900" : "text-muted"}`}>
                {label}
              </span>
              <span className="sr-only">
                {label}
                {done ? " (completed)" : ""}
              </span>
            </>
          );
          return (
            <li key={label} aria-current={current ? "step" : undefined} className="relative flex flex-col items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-5 right-1/2 -z-0 h-px w-full transition-colors duration-700 ${i <= step ? "bg-plum-900" : "bg-beige-300"}`}
                />
              )}
              {done && step < 4 ? (
                <button type="button" onClick={() => onJump(i)} className="relative z-10 flex flex-col items-center rounded-lg">
                  {inner}
                </button>
              ) : (
                <span className="relative z-10 flex flex-col items-center">{inner}</span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-center text-sm text-muted sm:hidden">
        Step {step + 1} of 5 · {STEPS[step]}
      </p>
    </nav>
  );
}

function StepShell({
  n,
  title,
  text,
  headingRef,
  children,
}: {
  n: number;
  title: string;
  text: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`step-${n}`} className="animate-[fadein_0.6s_ease-out]">
      <p className="eyebrow text-gold-700">Step 0{n + 1} of 05</p>
      <h2 id={`step-${n}`} ref={headingRef} tabIndex={-1} className="display mt-3 text-4xl text-plum-900 outline-none sm:text-5xl">
        {title}
      </h2>
      <p className="mt-3 text-muted">{text}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Actions({ onBack, primary, busy, className = "" }: { onBack?: () => void; primary: string; busy?: boolean; className?: string }) {
  return (
    <div className={`mt-10 flex flex-col-reverse gap-3 border-t border-beige-200 pt-8 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      {onBack ? (
        <button type="button" onClick={onBack} className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-colors hover:bg-beige-200/60">
          <Icon name="chevronLeft" size={16} /> Back
        </button>
      ) : (
        <span />
      )}
      <button
        type="submit"
        disabled={busy}
        className="group inline-flex items-center justify-center gap-3 rounded-full bg-linear-to-r from-gold-300 via-gold-400 to-gold-300 bg-[length:200%_100%] bg-left px-8 py-4 text-[0.78rem] font-medium tracking-[0.2em] text-plum-950 uppercase shadow-[0_10px_30px_-12px_rgb(207_169_98/0.8)] transition-all duration-500 hover:bg-right disabled:cursor-wait"
      >
        {busy && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-plum-900 border-t-transparent" />}
        {primary}
        {!busy && <Icon name="arrow" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />}
      </button>
    </div>
  );
}

function Summary({ room, stay, nights, total }: { room: Room | null; stay: Stay; nights: number; total: number }) {
  return (
    <aside aria-labelledby="sum-h" className="overflow-hidden rounded-[1.6rem] border border-gold-300/60 bg-beige-50 shadow-soft">
      <div className="relative aspect-[16/9] bg-plum-900">
        {room ? (
          <Image key={room.id} src={room.image} alt="" fill sizes="22rem" className="animate-[fadein_0.6s_ease-out] object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-plum-800 to-plum-950">
            <p className="font-display text-2xl text-gold-200">Vasudha Stay Inn</p>
          </div>
        )}
      </div>
      <div className="p-6">
        <h2 id="sum-h" className="eyebrow text-gold-700">Your stay</h2>
        <p className="display mt-2 text-3xl text-plum-900">{room ? room.name : "Room not chosen yet"}</p>
        <dl className="mt-5 space-y-3 text-sm">
          <Row t="Check-in" d={stay.checkIn ? `${formatDate(stay.checkIn)} · from ${site.checkIn}` : "—"} />
          <Row t="Check-out" d={stay.checkOut ? `${formatDate(stay.checkOut)} · by ${site.checkOut}` : "—"} />
          <Row t="Guests" d={`${stay.guests} · ${stay.rooms} ${stay.rooms === 1 ? "room" : "rooms"}`} />
        </dl>
        <div className="mt-5 border-t border-beige-200 pt-5" aria-live="polite">
          {room && nights > 0 ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4 text-muted">
                <dt>
                  {formatPrice(room.price)} × {nights} {nights === 1 ? "night" : "nights"}
                  {stay.rooms > 1 ? ` × ${stay.rooms} rooms` : ""}
                </dt>
                <dd>{formatPrice(total)}</dd>
              </div>
              <div className="flex justify-between text-muted">
                <dt>Taxes</dt>
                <dd>As applicable</dd>
              </div>
              <div className="flex items-baseline justify-between pt-2 text-plum-900">
                <dt className="font-medium">Estimated total</dt>
                <dd className="display text-3xl">{formatPrice(total)}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted">Your price appears once dates and a room are chosen.</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 bg-plum-950 px-6 py-4 text-sm text-beige-200">
        <Icon name="phone" size={16} className="text-gold-300" />
        Need help? <a href={site.phone.href} className="text-gold-200 hover:text-gold-300">{site.phone.display}</a>
      </div>
    </aside>
  );
}

function Row({ t, d }: { t: string; d: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{t}</dt>
      <dd className="text-right text-plum-900">{d}</dd>
    </div>
  );
}

function Confirmation({
  headingRef,
  reference,
  room,
  stay,
  nights,
  total,
  guest,
  payment,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  reference: string;
  room: Room;
  stay: Stay;
  nights: number;
  total: number;
  guest: Guest;
  payment: "hotel" | "online";
}) {
  const wa = `${site.whatsapp}?text=${encodeURIComponent(
    `Hello Vasudha Stay Inn, I have a booking request ${reference}: ${room.name}, ${formatDate(stay.checkIn)} to ${formatDate(stay.checkOut)}, ${stay.guests} guests.`,
  )}`;

  return (
    <section aria-labelledby="step-4" className="mx-auto max-w-3xl animate-[fadein_0.7s_ease-out]">
      <div className="relative overflow-hidden rounded-[2rem] bg-plum-950 p-8 text-center text-beige-100 sm:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gold-400/20 blur-3xl" />
        <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-gold-200 to-gold-400 text-plum-950 shadow-glow">
          <Icon name="check" size={34} />
        </span>
        <p className="eyebrow relative mt-8 text-gold-300">Booking request received</p>
        <h2 id="step-4" ref={headingRef} tabIndex={-1} className="display relative mt-4 text-4xl text-beige-50 outline-none sm:text-6xl">
          See you soon, {guest.name.trim().split(" ")[0]}.
        </h2>
        <p className="relative mx-auto mt-5 max-w-lg text-beige-200/85">
          Our team will confirm your {room.name} on {guest.phone}
          {payment === "online" ? " and send a secure payment link." : ". You'll pay at the hotel."}
        </p>
        <p className="relative mt-8 inline-flex flex-col rounded-2xl border border-gold-300/40 px-8 py-4">
          <span className="eyebrow text-[0.6rem] text-beige-200/70">Reference</span>
          <span className="mt-1 font-display text-3xl tracking-[0.12em] text-gold-200">{reference}</span>
        </p>
      </div>

      <div className="mt-8 rounded-[1.6rem] border border-beige-200 bg-beige-50 p-7 shadow-soft sm:p-9">
        <h3 className="display text-3xl text-plum-900">Booking summary</h3>
        <dl className="mt-6 grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
          <Row t="Room" d={`${room.name}${stay.rooms > 1 ? ` × ${stay.rooms}` : ""}`} />
          <Row t="Guests" d={String(stay.guests)} />
          <Row t="Check-in" d={`${formatDate(stay.checkIn)}, ${site.checkIn}`} />
          <Row t="Check-out" d={`${formatDate(stay.checkOut)}, ${site.checkOut}`} />
          <Row t="Nights" d={String(nights)} />
          <Row t="Payment" d={payment === "online" ? "Online (link to follow)" : "Pay at the hotel"} />
          <Row t="Guest" d={guest.name} />
          <Row t="Email" d={guest.email} />
          {guest.arrival && <Row t="Arrival" d={guest.arrival} />}
        </dl>
        <div className="mt-6 flex items-baseline justify-between border-t border-beige-200 pt-5 text-plum-900">
          <span className="font-medium">Estimated total (taxes as applicable)</span>
          <span className="display text-3xl">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-plum-900 px-6 py-3.5 text-sm text-beige-50 transition-colors hover:bg-plum-700">
          <Icon name="chat" size={16} /> Message us on WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border border-plum-900/25 px-6 py-3.5 text-sm text-plum-900 transition-all hover:border-gold-500 hover:bg-gold-300">
          Print summary
        </button>
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-plum-900/25 px-6 py-3.5 text-sm text-plum-900 transition-all hover:border-gold-500 hover:bg-gold-300">
          Back to home
        </Link>
      </div>
      <p className="mt-6 text-center text-xs text-muted">
        Design demo: no booking was made and no payment was taken.
      </p>
    </section>
  );
}
