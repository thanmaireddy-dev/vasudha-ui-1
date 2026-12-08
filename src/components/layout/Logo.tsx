import Link from "next/link";

/** Monogram + wordmark. `tone` picks colours for dark (plum/photo) or light (beige) surfaces. */
export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const onDark = tone === "light";
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="transition-transform duration-700 ease-luxe group-hover:rotate-45"
      >
        <rect
          x="6"
          y="6"
          width="28"
          height="28"
          transform="rotate(45 20 20)"
          fill="none"
          stroke="url(#lg)"
          strokeWidth="1.2"
        />
        <path d="M13 13.5 20 27l7-13.5" fill="none" stroke="url(#lg)" strokeWidth="1.8" />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0dfb8" />
            <stop offset="0.5" stopColor="#cfa962" />
            <stop offset="1" stopColor="#b48a43" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.35rem] tracking-[0.16em] uppercase ${onDark ? "text-beige-50" : "text-plum-900"}`}
        >
          Vasudha
        </span>{" "}
        <span
          className={`mt-1 [font-family:var(--font-accent)] text-[0.8rem] leading-none tracking-[0.28em] uppercase ${onDark ? "text-gold-300" : "text-gold-700"}`}
        >
          Stay Inn · Jagtial
        </span>
      </span>
      <span className="sr-only"> (home page)</span>
    </Link>
  );
}
