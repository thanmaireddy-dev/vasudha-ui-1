import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
};

/** Eyebrow + serif H2 + optional lead. `tone="dark"` is for plum backgrounds. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light",
  id,
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${dark ? "text-gold-300" : "text-gold-700"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`display mt-5 text-4xl sm:text-5xl lg:text-6xl ${dark ? "text-beige-50" : "text-plum-900"}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-6 text-lg leading-relaxed ${dark ? "text-beige-200/85" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
