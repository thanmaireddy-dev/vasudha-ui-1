import type { Metadata } from "next";
import { BookingFlow, type BookingQuery } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Book direct with Vasudha Stay Inn, Jagtial: choose your dates, room and payment option in five simple steps.",
};

export default async function BookingPage({ searchParams }: PageProps<"/booking">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  const query: BookingQuery = { checkin: one(sp.checkin), checkout: one(sp.checkout), guests: one(sp.guests), room: one(sp.room) };
  return (
    <>
      <section className="relative overflow-hidden bg-plum-950 pt-32 pb-24 text-center sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-rose-500/20 blur-3xl" />
        <p className="eyebrow relative text-gold-300">Book direct with the hotel</p>
        <h1 className="display relative mt-5 text-5xl text-beige-50 sm:text-7xl">
          Book your <em className="text-gold-sheen font-normal">stay</em>
        </h1>
        <p className="relative mx-auto mt-5 max-w-md px-5 text-lg text-beige-100/80">
          A little time away. A place to feel at home.
        </p>
      </section>

      <section aria-label="Booking steps" className="relative bg-beige-50 pb-24 sm:pb-32">
        <div className="relative z-10 mx-auto -mt-12 max-w-6xl rounded-[2rem] border border-beige-200 bg-beige-50 px-5 py-10 shadow-soft sm:px-10 sm:py-12">
          <BookingFlow query={query} />
        </div>
        <p className="mx-auto mt-8 max-w-xl px-5 text-center text-sm text-muted">
          Your details are shared only with Vasudha Stay Inn. No card details are collected on this site.
        </p>
      </section>
    </>
  );
}
