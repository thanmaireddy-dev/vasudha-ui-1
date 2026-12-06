"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Field, controlClass, describedBy, type FieldState } from "@/components/forms/Field";
import { Icon } from "@/components/ui/Icon";
import { validators } from "@/lib/validation";
import { site } from "@/data/site";

type Values = { name: string; phone: string; email: string; topic: string; message: string };
type Key = keyof Values;

const MAX = 1500;
const topics = [
  { value: "general", label: "General enquiry" },
  { value: "booking", label: "A room booking" },
  { value: "extended", label: "Extended stay" },
  { value: "group", label: "Corporate & group stays" },
  { value: "special", label: "A special request" },
];

const check = (k: Key, v: Values) =>
  k === "name"
    ? validators.name(v.name)
    : k === "phone"
      ? validators.phone(v.phone)
      : k === "email"
        ? validators.email(v.email)
        : k === "message"
          ? validators.message(v.message, MAX)
          : "";

const labels: Record<Key, string> = {
  name: "Your name",
  phone: "Phone number",
  email: "Email",
  topic: "What can we help with?",
  message: "Your message",
};

/**
 * Enquiry form with full validation states (UI only: nothing is sent).
 * Errors appear on blur, update live once shown, and are summarised on submit.
 */
export function ContactForm() {
  const params = useSearchParams();
  const initialTopic = topics.some((t) => t.value === params.get("enquiry"))
    ? params.get("enquiry")!
    : "general";

  const [values, setValues] = useState<Values>({ name: "", phone: "", email: "", topic: initialTopic, message: "" });
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [summary, setSummary] = useState<Key[]>([]);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errorOf = (k: Key) => (touched[k] ? check(k, values) : "");
  const stateOf = (k: Key): FieldState => {
    if (!touched[k]) return "idle";
    if (check(k, values)) return "error";
    if (k === "email" && !values.email) return "idle";
    return k === "topic" ? "idle" : "valid";
  };

  const set = (k: Key) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: Key) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const keys: Key[] = ["name", "phone", "email", "message"];
    setTouched({ name: true, phone: true, email: true, message: true, topic: true });
    const bad = keys.filter((k) => check(k, values));
    setSummary(bad);
    if (bad.length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      requestAnimationFrame(() => successRef.current?.focus());
    }, 1200);
  };

  const reset = () => {
    setValues({ name: "", phone: "", email: "", topic: "general", message: "" });
    setTouched({});
    setSummary([]);
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-[fadein_0.6s_ease-out] rounded-[1.6rem] border border-gold-300/60 bg-linear-to-br from-beige-50 via-rose-100/60 to-gold-200/40 p-10 text-center outline-none"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-gold-200 to-gold-400 text-plum-950">
          <Icon name="check" size={28} />
        </span>
        <h3 className="display mt-6 text-4xl text-plum-900">Thank you, {values.name.trim().split(" ")[0]}.</h3>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Your enquiry has been received. Our team will call or WhatsApp you on {values.phone} shortly.
          For anything urgent, call us on {site.phone.display}.
        </p>
        <p className="mt-4 text-xs text-muted">Design demo: no message was actually sent.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full border border-plum-900/25 px-6 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all hover:border-gold-500 hover:bg-gold-300"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-labelledby="enquiry-h" className="space-y-6">
      {summary.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-rose-300 bg-rose-100/70 p-5 outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <p className="font-medium text-plum-900">
            Please check {summary.length === 1 ? "this field" : `these ${summary.length} fields`}:
          </p>
          <ul className="mt-2 list-inside list-disc text-sm text-rose-500">
            {summary.map((k) => (
              <li key={k}>
                <a href={`#cf-${k}`} className="underline underline-offset-2 hover:text-plum-900">
                  {labels[k]}: {check(k, values)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="cf-name" label="Your name" required error={errorOf("name")} state={stateOf("name")}>
          <input
            id="cf-name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            onBlur={blur("name")}
            aria-required="true"
            aria-invalid={stateOf("name") === "error"}
            aria-describedby={describedBy("cf-name", stateOf("name"))}
            className={controlClass(stateOf("name"))}
            placeholder="e.g. Priya Sharma"
          />
        </Field>
        <Field id="cf-phone" label="Phone number" required error={errorOf("phone")} state={stateOf("phone")} hint="We'll call or WhatsApp you here.">
          <input
            id="cf-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
            onBlur={blur("phone")}
            aria-required="true"
            aria-invalid={stateOf("phone") === "error"}
            aria-describedby={describedBy("cf-phone", stateOf("phone"), true)}
            className={controlClass(stateOf("phone"))}
            placeholder="98xxx xxxxx"
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="cf-email" label="Email" error={errorOf("email")} state={stateOf("email")}>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            onBlur={blur("email")}
            aria-invalid={stateOf("email") === "error"}
            aria-describedby={describedBy("cf-email", stateOf("email"))}
            className={controlClass(stateOf("email"))}
            placeholder="you@example.com"
          />
        </Field>
        <Field id="cf-topic" label="What can we help with?" required>
          <select id="cf-topic"  value={values.topic} onChange={set("topic")} className={controlClass()}>
            {topics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="cf-message"
        label="Your message"
        required
        error={errorOf("message")}
        state={stateOf("message")}
        hint={
          <span className={values.message.length > MAX ? "text-rose-500" : ""}>
            {values.message.length.toLocaleString("en-IN")} / {MAX.toLocaleString("en-IN")} characters
          </span>
        }
      >
        <textarea
          id="cf-message"
          
          rows={5}
          value={values.message}
          onChange={set("message")}
          onBlur={blur("message")}
          aria-required="true"
          aria-invalid={stateOf("message") === "error"}
          aria-describedby={describedBy("cf-message", stateOf("message"), true)}
          className={`${controlClass(stateOf("message"))} resize-y`}
          placeholder="Your dates, number of guests, or anything we can help with."
        />
      </Field>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span className="text-rose-500" aria-hidden="true">*</span> Required. We only use your details to reply.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-plum-900 px-8 py-4 text-[0.78rem] font-medium tracking-[0.2em] text-beige-50 uppercase transition-colors duration-500 hover:bg-plum-700 disabled:cursor-wait disabled:opacity-80"
        >
          {status === "sending" ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-gold-300 border-t-transparent" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <Icon name="arrow" size={16} className="text-gold-300 transition-transform duration-500 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "sending" ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}
