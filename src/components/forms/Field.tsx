import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export type FieldState = "idle" | "error" | "valid";

type Props = {
  id: string;
  label: string;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  state?: FieldState;
  children: ReactNode;
  className?: string;
};

/**
 * Label + control + hint/error, with the three visual states used across forms:
 * idle, error (rose border, message, aria-invalid on the control) and valid (gold check).
 * Controls must set aria-describedby={describedBy(id, …)} themselves.
 */
export function Field({ id, label, required, hint, error, state = "idle", children, className = "" }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-plum-900">
        <span>
          {label}
          {required ? (
            <span className="text-rose-500" aria-hidden="true"> *</span>
          ) : (
            <span className="ml-1.5 font-normal text-muted">(optional)</span>
          )}
        </span>
      </label>
      <div className="relative">
        {children}
        {state === "valid" && (
          <Icon
            name="check"
            size={18}
            className="pointer-events-none absolute top-3.5 right-3.5 text-gold-500"
          />
        )}
      </div>
      {state === "error" && error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-rose-500">
          <span aria-hidden="true" className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-500 text-[0.65rem] font-bold text-beige-50">!</span>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const describedBy = (id: string, state: FieldState, hasHint = false) =>
  state === "error" ? `${id}-error` : hasHint ? `${id}-hint` : undefined;

/** Shared control styling; pass the field state for border colours. */
export const controlClass = (state: FieldState = "idle") =>
  `w-full rounded-xl border bg-beige-50 px-4 py-3 text-ink placeholder:text-muted/70 transition-colors duration-300 hover:border-gold-500 focus:border-gold-500 ${
    state === "error"
      ? "border-rose-500 bg-rose-100/40"
      : state === "valid"
        ? "border-gold-400 pr-10"
        : "border-beige-300"
  }`;
