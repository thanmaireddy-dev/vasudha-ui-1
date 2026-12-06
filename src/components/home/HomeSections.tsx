import Image from "next/image";
import Link from "next/link";
import { rooms, formatPrice } from "@/data/rooms";
import { amenities, offers } from "@/data/amenities";
import { highlights, landmarks, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

export function Welcome() {
  return (
    <section id="welcome" aria-labelledby="welcome-h" className="relative overflow-hidden bg-beige-50 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-rose-200/50 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            id="welcome-h"
            eyebrow="A warm welcome · Jagtial, Telangana"
            title={
              <>
                Stay, relax &amp;
                {" "}<br />
                <em className="font-normal text-plum-600">feel at home.</em>
              </>
            }
            text="Some places simply feel right. At Vasudha Stay Inn, modern comfort meets the warmth of thoughtful hospitality."
          />
          <p className="mt-5 max-w-xl text-muted">
            Discover 50 well-appointed rooms in Jagtial, designed to make every business trip, family
            visit, or little getaway feel effortless.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/rooms" variant="plum" arrow>
              Explore our rooms
            </ButtonLink>
            <ButtonLink href="/about" variant="outline">
              Our story
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <TiltCard className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/5]">
            <Image
              src="/images/executive-room.webp"
              alt="Executive Room with a king bed, warm cove lighting and full-height curtains"
              fill
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
          </TiltCard>
          <div className="absolute -bottom-8 -left-4 w-52 rounded-2xl border border-gold-300/60 bg-beige-50/95 p-5 shadow-soft backdrop-blur sm:-left-10 sm:w-60">
            <p className="display text-5xl text-plum-900">50</p>
            <p className="mt-1 text-sm text-muted">Well-appointed rooms, a short walk from Karimnagar Road.</p>
          </div>
        </Reveal>
      </div>

      <ul className="relative mx-auto mt-28 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-beige-200 bg-beige-200 px-0 sm:mx-8 lg:mx-auto lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal as="li" key={h.label} delay={i * 90} className="bg-beige-50 p-7 sm:p-9">
            <p className="display text-3xl text-plum-900 sm:text-4xl">{h.value}</p>
            <p className="mt-2 text-sm text-muted">{h.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function RoomsShowcase() {
  return (
    <section aria-labelledby="rooms-h" className="bg-beige-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              id="rooms-h"
              eyebrow="Find your perfect space"
              title="Rooms made for rest."
              text="Thoughtfully appointed. Beautifully comfortable. Unmistakably welcoming."
            />
          </Reveal>
          <Reveal delay={100}>
            <ButtonLink href="/rooms" variant="outline" arrow>
              All rooms
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-8 md:grid-cols-3">
          {rooms.map((r, i) => (
            <Reveal as="li" key={r.id} delay={i * 120}>
              <TiltCard className="h-full">
                <Link
                  href={`/rooms/${r.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-beige-50 shadow-soft ring-1 ring-beige-200 transition-shadow duration-500 hover:shadow-glow"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={r.image}
                      alt={r.imageAlt}
                      fill
                      sizes="(min-width:768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-plum-950/70 px-3 py-1.5 text-[0.65rem] tracking-[0.2em] text-gold-200 uppercase backdrop-blur">
                      {r.eyebrow}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="display text-3xl text-plum-900">{r.name}</h3>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="user" size={15} className="text-gold-500" /> {r.guests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="bed" size={15} className="text-gold-500" /> {r.bed}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="wifi" size={15} className="text-gold-500" /> Wi-Fi
                      </span>
                    </p>
                    <p className="mt-4 flex-1 text-muted">{r.summary}</p>
                    <div className="mt-6 flex items-end justify-between border-t border-beige-200 pt-5">
                      <p className="text-sm text-muted">
                        From{" "}
                        <span className="display text-2xl text-plum-900">{formatPrice(r.price)}</span>{" "}
                        / night
                      </p>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-plum-900/20 text-plum-900 transition-all duration-500 group-hover:border-gold-400 group-hover:bg-gold-300">
                        <Icon name="arrow" size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Amenities() {
  return (
    <section aria-labelledby="amen-h" className="relative overflow-hidden bg-plum-950 py-24 text-beige-100 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-rose-500/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="amen-h"
            tone="dark"
            align="center"
            eyebrow="The little things. Taken care of."
            title="Amenities & services"
            text="Everything you need for a comfortable stay. And a little more."
          />
        </Reveal>
        <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {amenities.map((a, i) => (
            <Reveal as="li" key={a.title} delay={(i % 5) * 70}>
              <div className="group h-full rounded-2xl border border-beige-50/10 bg-beige-50/[0.03] p-6 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold-300/50 hover:bg-beige-50/[0.07]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/40 text-gold-300 transition-colors duration-500 group-hover:bg-gold-300 group-hover:text-plum-950">
                  <Icon name={a.icon} size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl text-beige-50">{a.title}</h3>
                <p className="mt-1 text-sm text-beige-200/70">{a.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OffersTeaser() {
  return (
    <section aria-labelledby="offers-h" className="bg-beige-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="offers-h"
            eyebrow="Offers & special stays"
            title="A stay that fits your plans."
            text="A weekend away. A longer visit. A journey together."
          />
        </Reveal>
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal as="li" key={o.title} delay={i * 110}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-rose-200 bg-linear-to-br from-rose-100 via-beige-50 to-beige-100 p-8 transition-all duration-500 hover:border-gold-400 hover:shadow-soft">
                <span className="eyebrow text-rose-500">{o.tag}</span>
                <h3 className="display mt-4 text-3xl text-plum-900">{o.title}</h3>
                <p className="mt-2 text-xs tracking-[0.18em] text-gold-700 uppercase">{o.eyebrow}</p>
                <p className="mt-5 flex-1 text-muted">{o.text}</p>
                <Link
                  href={o.href}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium tracking-[0.16em] text-plum-900 uppercase after:absolute after:inset-0 hover:text-plum-600"
                >
                  {o.cta}
                  <Icon name="arrow" size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const strip = [
  { src: "/images/suite-room-detail.webp", alt: "Suite Room from a second angle, with its lounge and warm lighting" },
  { src: "/images/bathroom-vanity.webp", alt: "Stone bathroom vanity with a white basin and illuminated mirror" },
  { src: "/images/deluxe-room-detail.webp", alt: "Deluxe Room seen from a second angle" },
  { src: "/images/walk-in-shower.webp", alt: "Glass-enclosed walk-in shower with warm beige stone finishes" },
];

export function GalleryStrip() {
  return (
    <section aria-labelledby="gal-h" className="bg-beige-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading id="gal-h" eyebrow="A closer look" title="Picture your stay." />
          </Reveal>
          <Reveal delay={100}>
            <ButtonLink href="/gallery" variant="outline" arrow>
              View gallery
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {strip.map((s, i) => (
            <Reveal as="li" key={s.src} delay={i * 90} className={i % 2 ? "lg:mt-12" : ""}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LocationCta() {
  return (
    <section aria-labelledby="loc-h" className="relative isolate overflow-hidden bg-plum-900 py-24 sm:py-32">
      <Image
        src="/images/hotel-exterior.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-plum-950 via-plum-950/85 to-plum-900/40" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading
            id="loc-h"
            tone="dark"
            eyebrow="Your next stay, made special"
            title={
              <>
                A warm welcome
                {" "}<br />
                <em className="text-gold-sheen font-normal">awaits.</em>
              </>
            }
            text="Find your home away from home on Karimnagar Road, Jagtial."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/booking" arrow>
              Plan your stay
            </ButtonLink>
            <ButtonLink href="/location" variant="outlineLight">
              Directions
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-[1.6rem] border border-beige-50/15 bg-plum-950/50 p-8 backdrop-blur-md">
            <address className="not-italic">
              <p className="eyebrow text-gold-300">Find us</p>
              <p className="mt-4 text-lg leading-relaxed text-beige-100">
                {site.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
            </address>
            <ul className="mt-8 space-y-3 border-t border-beige-50/10 pt-6">
              {landmarks.map((l) => (
                <li key={l.name} className="flex items-start gap-3 text-beige-200/85">
                  <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-gold-300" />
                  <span>
                    <span className="text-beige-50">{l.name}</span> — {l.note}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={site.phone.href}
              className="mt-8 inline-flex items-center gap-2 text-gold-200 transition-colors hover:text-gold-300"
            >
              <Icon name="phone" size={17} /> {site.phone.intl} · 24/7
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
