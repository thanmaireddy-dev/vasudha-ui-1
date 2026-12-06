import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call or WhatsApp Vasudha Stay Inn on +91 98664 42727, email book@vasudhastayinn.com, or send an enquiry. Front desk open 24/7.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Here for you, always"
        title={
          <>
            Contact <em className="text-gold-sheen font-normal">us</em>
          </>
        }
        text="A question, a special request, or your next stay. We're here to help."
        image="/images/hotel-corridor.webp"
        imageAlt="Warmly lit hotel corridor leading to the rooms"
      />

      <section aria-label="Contact details and enquiry form" className="relative overflow-hidden bg-beige-50 py-24 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-40 h-[30rem] w-[30rem] rounded-full bg-rose-200/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-700">A warm welcome awaits</p>
            <h2 className="display mt-5 text-4xl text-plum-900 sm:text-5xl">
              Let&rsquo;s talk about
              <br />
              <em className="font-normal text-plum-600">your stay.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              For a reservation, a special request, or a little local guidance, we&rsquo;re here to help.
            </p>

            <ul className="mt-10 space-y-4">
              <li className="rounded-2xl border border-beige-200 bg-beige-100/60 p-5">
                <p className="eyebrow text-[0.62rem] text-muted">Call / WhatsApp</p>
                <a href={site.phone.href} className="display mt-1 block text-3xl text-plum-900 hover:text-plum-600">
                  {site.phone.display}
                </a>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={site.phone.href} className="inline-flex items-center gap-1.5 rounded-full bg-plum-900 px-4 py-2 text-xs tracking-[0.14em] text-beige-50 uppercase hover:bg-plum-700">
                    <Icon name="phone" size={14} /> Call now
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-plum-900/25 px-4 py-2 text-xs tracking-[0.14em] text-plum-900 uppercase hover:border-gold-500 hover:bg-gold-300">
                    <Icon name="chat" size={14} /> Open WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </li>
              <li className="rounded-2xl border border-beige-200 bg-beige-100/60 p-5">
                <p className="eyebrow text-[0.62rem] text-muted">Email us</p>
                <a href={`mailto:${site.email}`} className="mt-1 inline-flex items-center gap-2 text-lg break-all text-plum-900 hover:text-plum-600">
                  <Icon name="mail" size={18} className="shrink-0 text-gold-500" /> {site.email}
                </a>
              </li>
              <li className="rounded-2xl border border-beige-200 bg-beige-100/60 p-5">
                <p className="eyebrow text-[0.62rem] text-muted">Visit us</p>
                <address className="mt-1 leading-relaxed not-italic text-plum-900">
                  {site.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <Link href="/location" className="mt-2 inline-flex items-center gap-1.5 text-sm text-plum-600 hover:text-plum-900">
                  Location &amp; directions <Icon name="arrow" size={14} />
                </Link>
              </li>
              <li className="flex items-center gap-4 rounded-2xl bg-plum-900 p-5 text-beige-100">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-300/50 text-gold-300">
                  <Icon name="clock" size={22} />
                </span>
                <span>
                  <span className="block font-display text-xl text-beige-50">Front desk · 24 × 7</span>
                  <span className="block text-sm text-beige-200/75">A familiar welcome, at any hour.</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] border border-beige-200 bg-beige-50/90 p-7 shadow-soft backdrop-blur sm:p-10">
              <p className="eyebrow text-rose-500">Make yourself at home</p>
              <h2 id="enquiry-h" className="display mt-3 text-4xl text-plum-900">
                An enquiry, made simple.
              </h2>
              <p className="mt-3 text-muted">Tell us about your plans and our team will get back to you.</p>
              <div className="mt-8">
                <Suspense fallback={<div className="h-[34rem]" aria-hidden="true" />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
