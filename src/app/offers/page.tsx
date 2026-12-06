import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { HelpChoosing } from "@/components/rooms/HelpChoosing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { offers } from "@/data/amenities";

export const metadata: Metadata = {
  title: "Offers & Special Stays",
  description:
    "Weekend getaways, extended stays and corporate or group bookings at Vasudha Stay Inn, Jagtial.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Make yourself at home"
        title={
          <>
            Offers &amp; <em className="text-gold-sheen font-normal">special stays</em>
          </>
        }
        text="A weekend away. A longer visit. A journey together. Find a stay that fits your plans."
        image="/images/executive-room-detail.webp"
        imageAlt="Executive Room seating corner in warm light"
      />

      <section aria-label="Current offers" className="bg-beige-50 py-24 sm:py-32">
        <ul className="mx-auto max-w-7xl space-y-24 px-5 sm:space-y-32 sm:px-8">
          {offers.map((o, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={o.id}>
                <article aria-labelledby={`offer-${o.id}`} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                  <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                    <TiltCard className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-soft">
                      <Image
                        src={o.image}
                        alt={o.imageAlt}
                        fill
                        sizes="(min-width:1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </TiltCard>
                    <span
                      className={`absolute -top-5 flex h-24 w-24 rotate-[-8deg] items-center justify-center rounded-full bg-linear-to-br from-rose-200 to-rose-300 text-center font-display text-lg leading-tight text-plum-900 shadow-soft ${
                        flip ? "-right-3 sm:-right-5" : "-left-3 sm:-left-5"
                      }`}
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </span>
                  </Reveal>
                  <Reveal delay={120} className={flip ? "lg:order-1" : ""}>
                    <p className="eyebrow text-rose-500">{o.tag}</p>
                    <h2 id={`offer-${o.id}`} className="display mt-4 text-5xl text-plum-900 sm:text-6xl">
                      {o.title}
                    </h2>
                    <p className="mt-3 text-xs tracking-[0.2em] text-gold-700 uppercase">{o.eyebrow}</p>
                    <p className="mt-6 text-lg leading-relaxed text-muted">{o.text}</p>
                    <ul className="mt-8 space-y-3">
                      {o.perks.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-plum-900">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold-400/60 text-gold-700">
                            <Icon name="check" size={14} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={o.href}
                      className="group mt-10 inline-flex items-center gap-3 rounded-full bg-plum-900 px-7 py-3.5 text-[0.76rem] font-medium tracking-[0.2em] text-beige-50 uppercase transition-colors duration-500 hover:bg-plum-700"
                    >
                      {o.cta}
                      <Icon name="arrow" size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-24 max-w-2xl px-5 text-center text-sm text-muted">
          Stay ideas for every kind of visit. Rates are per room per night and subject to availability.
          Contact the hotel for current rates and any applicable offers.
        </p>
      </section>

      <HelpChoosing />
    </>
  );
}
