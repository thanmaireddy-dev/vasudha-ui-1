import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./Icon";

const base =
  "group/btn inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.2em] transition-all duration-500 ease-luxe";

const variants = {
  gold: "bg-linear-to-r from-gold-300 via-gold-400 to-gold-300 bg-[length:200%_100%] bg-left text-plum-950 shadow-[0_10px_30px_-12px_rgb(207_169_98/0.8)] hover:bg-right hover:shadow-[0_14px_36px_-10px_rgb(207_169_98/0.9)]",
  plum: "bg-plum-900 text-beige-50 hover:bg-plum-700",
  outline:
    "border border-plum-900/30 text-plum-900 hover:border-plum-900 hover:bg-plum-900 hover:text-beige-50",
  outlineLight:
    "border border-beige-50/50 text-beige-50 backdrop-blur-sm hover:border-gold-300 hover:bg-beige-50/10 hover:text-gold-200",
} as const;

type Variant = keyof typeof variants;

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <Icon
          name="arrow"
          size={16}
          className="transition-transform duration-500 ease-luxe group-hover/btn:translate-x-1"
        />
      )}
    </>
  );
}

export function ButtonLink({
  variant = "gold",
  arrow,
  children,
  className = "",
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  );
}

export function Button({
  variant = "gold",
  arrow,
  children,
  className = "",
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
