"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

/**
 * Transparent over the home hero, turns into a frosted plum bar on scroll.
 * Mobile menu is a full-screen dialog with focus kept inside and Esc to close.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = [...menuRef.current.querySelectorAll<HTMLElement>("a,button")];
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-luxe ${
        solid
          ? "bg-plum-950/85 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl"
          : "bg-linear-to-b from-plum-950/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[0.74rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold-300 after:transition-transform after:duration-500 after:ease-luxe hover:text-gold-200 ${
                      active
                        ? "text-gold-200 after:scale-x-100"
                        : "text-beige-100/90 after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 text-sm text-beige-100/90 transition-colors hover:text-gold-200 xl:flex"
          >
            <Icon name="phone" size={16} />
            {site.phone.display}
          </a>
          <Link
            href="/booking"
            className="hidden rounded-full border border-gold-300/70 px-5 py-2.5 text-[0.72rem] font-medium tracking-[0.22em] text-gold-200 uppercase transition-all duration-500 ease-luxe hover:bg-gold-300 hover:text-plum-950 sm:inline-flex"
          >
            Reserve
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-beige-50 transition-colors hover:bg-beige-50/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="h-[calc(100dvh-5rem)] overflow-y-auto bg-plum-950 px-6 pt-6 pb-12 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {[{ href: "/", label: "Home" }, ...navLinks, { href: "/policies", label: "Policies" }].map(
              (l, i) => (
                <li key={l.href} className="border-b border-beige-50/10">
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex items-baseline justify-between py-4 font-display text-3xl text-beige-50 transition-colors hover:text-gold-200 aria-[current=page]:text-gold-300"
                  >
                    {l.label}
                    <span className="text-xs tracking-[0.3em] text-beige-50/40">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="mt-10 flex flex-col gap-4">
          <Link
            href="/booking"
            className="rounded-full bg-gold-300 py-4 text-center text-sm font-medium tracking-[0.2em] text-plum-950 uppercase"
          >
            Book your stay
          </Link>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 py-2 text-beige-100"
          >
            <Icon name="phone" size={16} /> {site.phone.intl}
          </a>
        </div>
      </div>
    </header>
  );
}
