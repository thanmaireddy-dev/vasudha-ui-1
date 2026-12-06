import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rooms, formatPrice } from "@/data/rooms";
import { videos } from "@/data/media";
import { site } from "@/data/site";
import { RoomGallery } from "@/components/rooms/RoomGallery";
import { StayCard } from "@/components/rooms/StayCard";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { LightboxItem } from "@/components/ui/Lightbox";

const amenityIcon: Record<string, IconName> = {
  "Air conditioning": "snowflake",
  "LED TV": "tv",
  "High-speed Wi-Fi": "wifi",
  Wardrobe: "lift",
  "Attached bathroom": "sparkle",
  "Complimentary toiletries": "check",
  "Room service on request": "bell",
  "Daily housekeeping": "sparkle",
  "Lounge area": "sofa",
};

export function generateStaticParams() {
  return rooms.map((r) => ({ id: r.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/rooms/[id]">): Promise<Metadata> {
  const { id } = await params;
  const room = rooms.find((r) => r.id === id);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.summary} ${room.guests}, ${room.bed}. From ${formatPrice(room.price)} per night.`,
  };
}

export default async function RoomPage({ params }: PageProps<"/rooms/[id]">) {
  const { id } = await params;
  const room = rooms.find((r) => r.id === id);
  if (!room) notFound();

  const others = rooms.filter((r) => r.id !== room.id);
  const media: LightboxItem[] = [
    { type: "image", src: room.image, alt: room.imageAlt, caption: room.name },
    { type: "image", src: room.detailImage, alt: `${room.name} from a second angle`, caption: `${room.name} · A closer look` },
    { type: "image", src: "/images/bathroom-vanity.webp", alt: "Stone bathroom vanity with a white basin and an illuminated mirror", caption: "Attached bathroom" },
    { type: "image", src: "/images/walk-in-shower.webp", alt: "Glass-enclosed walk-in shower with warm beige stone finishes", caption: "Walk-in shower" },
    { type: "image", src: "/images/hotel-corridor.webp", alt: "Warmly lit corridor with walnut doors and polished stone floors", caption: "The corridor" },
    { type: "video", src: videos.roomTour.src, poster: videos.roomTour.poster, alt: videos.roomTour.label, caption: "Room tour" },
  ];

  return (
    <>
      <div className="bg-plum-950 pt-20" />
      <article aria-labelledby="room-h" className="bg-beige-50 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-plum-900">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/rooms" className="hover:text-plum-900">Rooms &amp; Suites</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-plum-900">{room.name}</li>
            </ol>
          </nav>

          <header className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-gold-700">{room.eyebrow}</p>
              <h1 id="room-h" className="display mt-4 text-5xl text-plum-900 sm:text-7xl">
                {room.name}
              </h1>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
              <li className="inline-flex items-center gap-2"><Icon name="user" size={17} className="text-gold-500" /> {room.guests}</li>
              <li className="inline-flex items-center gap-2"><Icon name="bed" size={17} className="text-gold-500" /> {room.bed}</li>
              <li className="inline-flex items-center gap-2"><Icon name="wifi" size={17} className="text-gold-500" /> Free Wi-Fi</li>
              <li className="inline-flex items-center gap-2"><Icon name="snowflake" size={17} className="text-gold-500" /> AC</li>
            </ul>
          </header>

          <div className="mt-10">
            <RoomGallery items={media} name={room.name} />
          </div>

          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_24rem] lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-700">Thoughtfully designed for you</p>
                <h2 className="display mt-4 text-4xl text-plum-900 sm:text-5xl">Settle in. Feel at home.</h2>
                <p className="mt-6 text-lg leading-relaxed text-muted">{room.summary}</p>
                <p className="mt-4 leading-relaxed text-muted">{room.description}</p>
                <p className="mt-6 inline-flex rounded-full bg-rose-100 px-4 py-2 text-sm text-rose-500">{room.idealFor}</p>
              </Reveal>

              <Reveal className="mt-16">
                <h2 className="display text-3xl text-plum-900 sm:text-4xl">Room amenities</h2>
                <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-5 min-[360px]:grid-cols-2 sm:grid-cols-3 sm:gap-x-6">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex min-w-0 items-center gap-3 text-muted">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/50 text-gold-700">
                        <Icon name={amenityIcon[a] ?? "check"} size={18} />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-16">
                <div className="grid items-center gap-8 overflow-hidden rounded-[1.6rem] bg-plum-950 p-6 text-beige-100 sm:grid-cols-[13rem_1fr] sm:p-8">
                  <div className="relative mx-auto aspect-[30/49] w-48 overflow-hidden rounded-t-[6rem] rounded-b-2xl border border-gold-300/60 sm:w-full">
                    <AmbientVideo
                      src={videos.roomTour.src}
                      poster={videos.roomTour.poster}
                      label={videos.roomTour.label}
                      controlsClassName="bottom-3 right-3"
                    />
                  </div>
                  <div>
                    <p className="eyebrow text-gold-300">Filmed at the hotel</p>
                    <h2 className="display mt-3 text-3xl text-beige-50 sm:text-4xl">Take the room tour.</h2>
                    <p className="mt-4 text-beige-200/80">
                      A short walk through our rooms: the beds, the lighting, the little corners that
                      make a stay feel easy.
                    </p>
                    <Link href="/gallery" className="mt-6 inline-flex items-center gap-2 text-sm tracking-[0.16em] text-gold-200 uppercase hover:text-gold-300">
                      See the full gallery <Icon name="arrow" size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal className="mt-16">
                <h2 className="display text-3xl text-plum-900 sm:text-4xl">Good to know</h2>
                <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { t: "Check-in", d: site.checkIn },
                    { t: "Check-out", d: site.checkOut },
                    { t: "Front desk", d: "24 hours" },
                  ].map((x) => (
                    <div key={x.t} className="rounded-2xl border border-beige-200 bg-beige-100/70 p-6">
                      <dt className="eyebrow text-[0.62rem] text-muted">{x.t}</dt>
                      <dd className="display mt-2 text-3xl text-plum-900">{x.d}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm text-muted">
                  A valid government-issued photo ID is required at check-in.{" "}
                  <Link href="/policies" className="text-plum-900 underline decoration-gold-400 underline-offset-4 hover:text-plum-600">
                    All hotel policies
                  </Link>
                </p>
              </Reveal>
            </div>

            <div className="lg:sticky lg:top-28 lg:self-start">
              <StayCard room={room} />
            </div>
          </div>
        </div>
      </article>

      <section aria-labelledby="other-h" className="bg-beige-100 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold-700">Another way to stay</p>
              <h2 id="other-h" className="display mt-4 text-4xl text-plum-900 sm:text-5xl">Explore our other rooms.</h2>
            </div>
            <Link href="/rooms" className="inline-flex items-center gap-2 text-sm tracking-[0.16em] text-plum-900 uppercase hover:text-plum-600">
              All rooms &amp; suites <Icon name="arrow" size={15} />
            </Link>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {others.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/rooms/${r.id}`}
                  className="group grid overflow-hidden rounded-[1.6rem] bg-beige-50 shadow-soft ring-1 ring-beige-200 transition-shadow duration-500 hover:shadow-glow sm:grid-cols-2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
                    <Image
                      src={r.image}
                      alt={r.imageAlt}
                      fill
                      sizes="(min-width:768px) 25vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col p-7">
                    <h3 className="display text-3xl text-plum-900">{r.name}</h3>
                    <p className="mt-2 text-sm text-muted">{r.guests} · {r.bed}</p>
                    <p className="mt-4 flex-1 text-muted">{r.summary}</p>
                    <p className="mt-6 text-sm text-muted">
                      From <span className="display text-2xl text-plum-900">{formatPrice(r.price)}</span> / night
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
