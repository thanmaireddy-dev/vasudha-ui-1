import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AreaMap } from "@/components/location/AreaMap";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { landmarks, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Find Vasudha Stay Inn on Karimnagar Road, Govindpalli, Jagtial, opposite the Integrated Collector Office and next to the Ganesh Temple.",
};

const arrival: { icon: IconName; title: string; text: string }[] = [
  { icon: "parking", title: "Arrive with ease", text: "Parking is available at the property." },
  { icon: "clock", title: "A welcome, around the clock", text: "Our front desk is here to help, 24/7." },
  { icon: "calendar", title: "Check-in from 12:00 PM", text: "Check-out by 11:00 AM. Ask us about early arrival." },
];

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Your way to a warm welcome"
        title={
          <>
            Location &amp; <em className="text-gold-sheen font-normal">directions</em>
          </>
        }
        text="Easy to find. A pleasure to arrive. Plan your visit to Vasudha Stay Inn."
        image="/images/hotel-exterior.webp"
        imageAlt="Vasudha Stay Inn's facade lit at dusk on Karimnagar Road"
      />

      <section aria-labelledby="find-h" className="bg-beige-50 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal>
            <SectionHeading id="find-h" eyebrow="Our address" title="Find us in Jagtial." />
            <address className="mt-8 text-lg leading-relaxed not-italic text-plum-900">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-gold-300 via-gold-400 to-gold-300 bg-[length:200%_100%] bg-left px-6 py-3.5 text-[0.74rem] font-medium tracking-[0.18em] text-plum-950 uppercase transition-all duration-500 hover:bg-right"
              >
                <Icon name="pin" size={16} /> Get directions
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
              <a
                href={site.phone.href}
                className="inline-flex items-center gap-2 rounded-full border border-plum-900/25 px-6 py-3.5 text-[0.74rem] font-medium tracking-[0.18em] text-plum-900 uppercase transition-all hover:border-gold-500 hover:bg-gold-300"
              >
                <Icon name="phone" size={16} /> {site.phone.intl}
              </a>
            </div>

            <h3 className="eyebrow mt-14 text-gold-700">Nearby landmarks</h3>
            <ol className="mt-5 space-y-3">
              {landmarks.map((l, i) => (
                <li
                  key={l.name}
                  className="flex items-center gap-4 rounded-2xl border border-beige-200 bg-beige-100/60 p-4 transition-colors hover:border-gold-400"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum-900 font-display text-lg text-gold-200">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-medium text-plum-900">{l.name}</span>
                    <span className="block text-sm text-muted">{l.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120} className="lg:pt-6">
            <AreaMap />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="arrival-h" className="bg-plum-950 py-20 text-beige-100 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="arrival-h" className="display text-center text-4xl text-beige-50 sm:text-5xl">
            Plan your arrival with us.
          </h2>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {arrival.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-beige-50/10 bg-beige-50/[0.04] p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/50 text-gold-300">
                    <Icon name={a.icon} size={22} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-beige-50">{a.title}</h3>
                  <p className="mt-2 text-beige-200/75">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
