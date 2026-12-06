import type { SVGProps } from "react";

const paths = {
  wifi: "M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01",
  snowflake:
    "M12 2v20M4.2 7l15.6 10M19.8 7 4.2 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5",
  bell: "M4 17h16M6 17a6 6 0 0 1 12 0M12 8V6M10 6h4M3 20h18",
  lift: "M5 3h14v18H5zM12 3v18M8.5 10.5 9 9l.5 1.5M14.5 13.5 15 15l.5-1.5",
  parking: "M4 4h16v16H4zM9.5 16V8h3a2.5 2.5 0 0 1 0 5h-3",
  camera: "M3 7h12l2 3-11 4-3-7zM14 12.5l1.5 4M4 20h8M8 15v5",
  bolt: "M13 2 5 13.5h6L10 22l8-11.5h-6L13 2z",
  sparkle:
    "M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  shield: "M12 3 4.5 6v5.5c0 4.5 3 8 7.5 9.5 4.5-1.5 7.5-5 7.5-9.5V6L12 3zM9 12l2.2 2.2L15 10.5",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0",
  bed: "M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M6.5 9V7a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v2M3 18v1.5M21 18v1.5",
  arrow: "M4 12h16M14 6l6 6-6 6",
  arrowDown: "M12 4v16M6 14l6 6 6-6",
  phone:
    "M5 3.5h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2z",
  mail: "M3.5 5.5h17v13h-17zM3.5 6.5l8.5 6.5 8.5-6.5",
  pin: "M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  menu: "M3.5 8h17M3.5 16h17",
  close: "M5 5l14 14M19 5 5 19",
  calendar: "M4 6h16v14H4zM4 10h16M8.5 3.5v4M15.5 3.5v4",
  chat: "M4 5h16v11H9l-5 4V5z",
  play: "M7 4.5v15l12-7.5-12-7.5z",
  pause: "M8 5v14M16 5v14",
  chevronLeft: "M15 5l-7 7 7 7",
  chevronRight: "M9 5l7 7-7 7",
  expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  sofa: "M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 11h18v6H3zM5 17v2M19 17v2",
  tv: "M3 5h18v12H3zM8 21h8M12 17v4",
} as const;

export type IconName = keyof typeof paths;

type Props = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

/** Decorative line icon. Pair with visible text or an aria-label on the parent. */
export function Icon({ name, size = 20, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}
