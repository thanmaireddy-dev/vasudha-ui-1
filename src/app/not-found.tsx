import Image from "next/image";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-plum-950 px-5 pt-24 pb-16 sm:px-8">
      <Image
        src="/images/hotel-corridor.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-30"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-radial from-plum-950/40 to-plum-950" />
      <div className="mx-auto max-w-2xl text-center">
        <p className="display text-gold-sheen text-[8rem] leading-none sm:text-[11rem]" aria-hidden="true">
          404
        </p>
        <h1 className="display mt-4 text-4xl text-beige-50 sm:text-5xl">This door leads nowhere.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-beige-100/80">
          The page you were looking for has checked out. Let us walk you back to the lobby.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/rooms" variant="outlineLight">
            Browse rooms
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
