import Link from "next/link";
import { footerLinks, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-950 text-beige-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-rose-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="display mt-8 max-w-xs text-2xl text-beige-50">
              Thoughtful comfort. Genuine hospitality. A memorable stay in Jagtial.
            </p>
            <p className="eyebrow mt-6 text-gold-300/80">Business · Leisure · Feeling at home</p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="eyebrow text-gold-300">
              Explore
            </h2>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-beige-200/80 transition-colors hover:text-gold-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-gold-300">Get in touch</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={site.phone.href}
                  className="flex items-center gap-3 transition-colors hover:text-gold-200"
                >
                  <Icon name="phone" size={17} className="text-gold-400" />
                  {site.phone.intl}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold-200"
                >
                  <Icon name="chat" size={17} className="text-gold-400" />
                  WhatsApp us
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 break-all transition-colors hover:text-gold-200"
                >
                  <Icon name="mail" size={17} className="shrink-0 text-gold-400" />
                  {site.email}
                </a>
              </li>
              <li className="text-sm text-beige-200/70">Front desk · 24 × 7</li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-gold-300">Find us</h2>
            <address className="mt-6 not-italic leading-relaxed text-beige-200/80">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <Link
              href="/location"
              className="mt-5 inline-flex items-center gap-2 text-sm tracking-[0.18em] text-gold-200 uppercase transition-colors hover:text-gold-300"
            >
              Location & arrival <Icon name="arrow" size={15} />
            </Link>
          </div>
        </div>

        <div className="gold-rule mt-16 opacity-40" />
        <div className="mt-8 flex flex-col gap-4 text-sm text-beige-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vasudha Stay Inn. All rights reserved.</p>
          <p>UI redesign concept · Static demo, no live bookings</p>
        </div>
      </div>
    </footer>
  );
}
