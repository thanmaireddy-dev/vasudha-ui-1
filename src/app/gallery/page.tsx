import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Photos and videos of Vasudha Stay Inn, Jagtial: the rooms, the building, the corridors and the details that make a stay feel special.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="A closer look"
        title={
          <>
            Photo <em className="text-gold-sheen font-normal">Gallery</em>
          </>
        }
        text="Explore our property, rooms, and the details that make a stay feel special."
        image="/images/hotel-corridor.webp"
        imageAlt="Warmly lit hotel corridor with walnut doors and polished stone floors"
      />

      <section aria-label="Photos and videos" className="bg-beige-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </section>

      <section aria-labelledby="gal-cta" className="bg-beige-100 py-24 text-center sm:py-28">
        <Reveal className="mx-auto max-w-2xl px-5">
          <p className="eyebrow text-gold-700">Your stay, thoughtfully considered</p>
          <h2 id="gal-cta" className="display mt-4 text-4xl text-plum-900 sm:text-5xl">
            Find your kind of comfort.
          </h2>
          <p className="mt-4 text-lg text-muted">Three room categories. One warm welcome.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/rooms" variant="plum" arrow>
              Explore our rooms
            </ButtonLink>
            <ButtonLink href="/booking" variant="outline">
              Book your stay
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
