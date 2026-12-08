"use client";

import { useId, type ReactNode } from "react";

export type ArchShape = "ogee" | "cusped" | "round" | "segment";

const f = (n: number) => +n.toFixed(4);

/**
 * Arch outlines in objectBoundingBox units (0–1 on both axes) for a frame whose
 * width ÷ height is `aspect`. Computing the curve from the aspect keeps a round
 * arch round (not squashed) whatever the frame's proportions.
 */
export function archPath(shape: ArchShape, aspect: number): string {
  // Height of a true semicircle in y-units, capped so wide frames get a
  // flattened "basket" arch instead of a dome that eats the picture.
  const r = Math.min(0.5 * aspect, 0.34);

  if (shape === "round") {
    return `M0,1 L0,${f(r)} A0.5,${f(r)} 0 0 1 1,${f(r)} L1,1 Z`;
  }

  if (shape === "segment") {
    const h = Math.min(0.22, 0.12 * aspect);
    return `M0,1 L0,${f(h)} Q0.5,${f(-h * 0.92)} 1,${f(h)} L1,1 Z`;
  }

  if (shape === "ogee") {
    // Pointed Mughal arch with a gentle reverse curve at the tip.
    const s = Math.min(0.62 * aspect, 0.42);
    return [
      `M0,1 L0,${f(s)}`,
      `C0,${f(s * 0.42)} 0.26,${f(s * 0.22)} 0.41,${f(s * 0.11)}`,
      `C0.465,${f(s * 0.07)} 0.49,${f(s * 0.035)} 0.5,0`,
      `C0.51,${f(s * 0.035)} 0.535,${f(s * 0.07)} 0.59,${f(s * 0.11)}`,
      `C0.74,${f(s * 0.22)} 1,${f(s * 0.42)} 1,${f(s)}`,
      "L1,1 Z",
    ].join(" ");
  }

  // Cusped (multifoil) arch: seven lobes along a half-ellipse.
  const lobes = 7;
  const k = 1.13; // how far each lobe swells past the cusps
  const rx = 0.5 / k;
  const ry = r / k;
  const cy = r;
  const pt = (a: number, s = 1) => [0.5 + rx * s * Math.cos(a), cy - ry * s * Math.sin(a)];
  const [x0, y0] = pt(Math.PI);
  let d = `M0,1 L0,${f(cy)} L${f(x0)},${f(y0)}`;
  for (let i = 0; i < lobes; i++) {
    const a1 = Math.PI - (i * Math.PI) / lobes;
    const a2 = Math.PI - ((i + 1) * Math.PI) / lobes;
    const [cx1, cy1] = pt((a1 + a2) / 2, k * 1.02);
    const [x2, y2] = pt(a2);
    d += ` Q${f(cx1)},${f(Math.max(0, cy1))} ${f(x2)},${f(y2)}`;
  }
  return `${d} L1,${f(cy)} L1,1 Z`;
}

type Props = {
  shape: ArchShape;
  /** Width ÷ height. Kept constant across breakpoints so the curve and any hotspots stay true. */
  aspect: number;
  className?: string;
  /** Gold outline traced along the arch. */
  outline?: boolean;
  /** Warm light along the inside edge of the arch. */
  glow?: boolean;
  /** The picture or video, clipped to the arch. */
  children: ReactNode;
  /** Rendered above the clip (not clipped): hotspots, badges. */
  overlay?: ReactNode;
  /** Fill the parent box instead of sizing from `aspect` (aspect then only shapes the curve). */
  fill?: boolean;
  /** Makes the whole frame a button that opens the viewer. */
  onOpen?: () => void;
  openLabel?: string;
};

export function ArchFrame({
  shape,
  aspect,
  className = "",
  outline = true,
  glow = false,
  children,
  overlay,
  fill = false,
  onOpen,
  openLabel,
}: Props) {
  const id = useId().replace(/:/g, "");
  const d = archPath(shape, aspect);

  return (
    <div className={`relative ${className}`} style={fill ? undefined : { aspectRatio: aspect }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <clipPath id={`arch-${id}`} clipPathUnits="objectBoundingBox">
          <path d={d} />
        </clipPath>
      </svg>

      <div className="absolute inset-0 overflow-hidden bg-plum-900" style={{ clipPath: `url(#arch-${id})` }}>
        {children}
        {glow && (
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <path d={d} fill="none" stroke="#e2c88d" strokeOpacity="0.55" strokeWidth="28" vectorEffect="non-scaling-stroke" style={{ filter: "blur(14px)" }} />
          </svg>
        )}
        {onOpen && (
          <button
            type="button"
            onClick={onOpen}
            aria-label={openLabel}
            className="absolute inset-0 z-[1] cursor-zoom-in focus-visible:outline-none"
          />
        )}
      </div>

      {outline && (
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="sp-glow pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={d} fill="none" stroke="#e2c88d" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {/* Focus ring that follows the arch (a rectangle ring would look wrong here). */}
      {onOpen && (
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="sp-focus pointer-events-none absolute -inset-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+0.75rem)] opacity-0" aria-hidden="true">
          <path d={d} fill="none" stroke="#cfa962" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {overlay}
    </div>
  );
}
