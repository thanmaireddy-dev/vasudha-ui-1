import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  image: string;
  imageAlt: string;
};

/** Shared interior-page hero: full-bleed photo with a slow Ken Burns zoom and a plum veil. */
export function PageHero({ eyebrow, title, text, image, imageAlt }: Props) {
  return (
    <section className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-plum-950 pt-28 pb-16 sm:pb-24">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-[kenburns_18s_ease-out_forwards] object-cover motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-plum-950 via-plum-950/55 to-plum-950/35"
      />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="eyebrow text-gold-300">{eyebrow}</p>
        <h1 className="display mt-5 max-w-3xl text-5xl text-beige-50 sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {text && <p className="mt-6 max-w-xl text-lg text-beige-100/85">{text}</p>}
      </div>
    </section>
  );
}
