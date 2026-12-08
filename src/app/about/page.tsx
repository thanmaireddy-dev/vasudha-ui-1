import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Amenities, GalleryStrip, LocationCta } from "@/components/home/HomeSections";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { highlights } from "@/data/site";
import { videos } from "@/data/media";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vasudha Stay Inn: 50 private rooms on Karimnagar Road, Jagtial, with modern comfort and warm, round-the-clock hospitality.",
};

const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "sparkle",
    title: "Comfort, considered",
    text: "Soft lighting, welcoming interiors, and the everyday essentials that make it easy to settle in.",
  },
  {
    icon: "bell",
    title: "Hospitality, personal",
    text: "A front desk available around the clock, with a helping hand whenever you need assistance.",
  },
  {
    icon: "pin",
    title: "Jagtial, within reach",
    text: "Find us on Karimnagar Road, opposite the Integrated Collector Office in Govindpalli.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The feeling of a good stay"
        title={
          <>
            A little closer <em className="text-gold-sheen font-normal">to home.</em>
          </>
        }
        text="Thoughtful comfort. Warm hospitality. A welcoming place in Jagtial."
        image="/images/hotel-exterior.webp"
        imageAlt="Vasudha Stay Inn's contemporary facade lit in warm gold at dusk"
      />

      <section aria-labelledby="story-h" className="relative overflow-hidden bg-beige-50 py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-rose-200/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="relative">
            <TiltCard className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] shadow-soft">
              <Image
                src="/images/suite-room.webp"
                alt="Suite Room with a king bed, warm beige interiors and a lounge corner"
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </TiltCard>
            <div className="absolute -right-2 -bottom-8 w-44 overflow-hidden rounded-2xl border-4 border-beige-50 shadow-soft sm:-right-8 sm:w-56">
              <div className="relative aspect-square">
                <Image src="/images/hotel-corridor.webp" alt="" fill sizes="224px" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              id="story-h"
              eyebrow="Welcome to Vasudha"
              title={
                <>
                  Stay, relax &amp;
                  {" "}<br />
                  <em className="font-normal text-plum-600">feel at home.</em>
                </>
              }
              text="Some places simply feel right. At Vasudha Stay Inn, modern comfort meets the warmth of thoughtful hospitality."
            />
            <div className="mt-6 max-w-xl space-y-4 text-muted">
              <p>
                Our 50 private rooms in Jagtial offer a welcoming place to pause, recharge, and feel at
                home. From a short business visit to time with family, every stay begins with the
                essentials thoughtfully taken care of.
              </p>
              <p>
                Choose from Deluxe, Executive, and Suite rooms, each with a comfortable king bed, warm
                interiors, and the space to make the stay your own.
              </p>
            </div>
            <div className="mt-10">
              <ButtonLink href="/rooms" variant="plum" arrow>
                Find your room
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <ul className="relative mx-auto mt-28 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-beige-200 bg-beige-200 sm:mx-8 lg:mx-auto lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.label} delay={i * 90} className="bg-beige-50 p-7 sm:p-9">
              <p className="display text-3xl text-plum-900 sm:text-4xl">{h.value}</p>
              <p className="mt-2 text-sm text-muted">{h.label}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pillars-h" className="bg-beige-100 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              id="pillars-h"
              align="center"
              eyebrow="Our way of welcoming you"
              title="The details make the difference."
            />
          </Reveal>
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 120}>
                <div className="group h-full rounded-[1.6rem] border border-beige-200 bg-beige-50 p-9 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold-400 hover:shadow-soft">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-gold-200 to-gold-400 text-plum-950 transition-transform duration-500 group-hover:rotate-12">
                    <Icon name={p.icon} size={24} />
                  </span>
                  <h3 className="display mt-7 text-3xl text-plum-900">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="arrive-h" className="relative overflow-hidden bg-plum-950 py-24 text-beige-100 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-0 h-[30rem] w-[30rem] rounded-full bg-rose-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <Reveal className="mx-auto w-full max-w-[20rem]">
            <div className="relative aspect-[30/49] overflow-hidden rounded-t-[10rem] rounded-b-[1.75rem] border border-gold-300/70 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)]">
              <AmbientVideo
                src={videos.exterior.src}
                poster={videos.exterior.poster}
                label={videos.exterior.label}
                controlsClassName="bottom-4 right-4"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              id="arrive-h"
              tone="dark"
              eyebrow="Your own quiet corner"
              title={
                <>
                  Space to
                  {" "}<br />
                  <em className="text-gold-sheen font-normal">simply be.</em>
                </>
              }
              text="A contemporary address on Karimnagar Road, with parking at the door and a welcome waiting at the front desk, day or night."
            />
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/location" arrow>
                Plan your arrival
              </ButtonLink>
              <ButtonLink href="/sneak-peek" variant="outlineLight">
                Take a sneak peek
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Amenities />
      <GalleryStrip />
      <LocationCta />
    </>
  );
}
