import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BookingBar } from "@/components/home/BookingBar";
import { RoomTour } from "@/components/home/RoomTour";
import { RoomsExplorer } from "@/components/rooms/RoomsExplorer";
import { RoomCompare } from "@/components/rooms/RoomCompare";
import { HelpChoosing } from "@/components/rooms/HelpChoosing";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Deluxe, Executive and Suite rooms at Vasudha Stay Inn, Jagtial: king beds, free Wi-Fi, AC and daily housekeeping, from ₹2,699 a night.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our accommodation"
        title={
          <>
            Rooms &amp; <em className="text-gold-sheen font-normal">Suites</em>
          </>
        }
        text="Choose from 50 well-appointed rooms, designed for your comfort and stay."
        image="/images/suite-room.webp"
        imageAlt="Suite Room with warm beige interiors, a king bed and a lounge area"
      />

      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-8">
        <BookingBar title="Your stay" subtitle="Book direct with the hotel" />
      </div>

      <section aria-label="Room types" className="bg-beige-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RoomsExplorer />
        </div>
      </section>

      <RoomTour />

      <section aria-labelledby="compare-h" className="bg-beige-50 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              id="compare-h"
              align="center"
              eyebrow="At a glance"
              title="Compare your options."
              text="Every room has a king bed, free Wi-Fi, AC and daily housekeeping. Here is what sets them apart."
            />
          </Reveal>
          <Reveal delay={120} className="mt-14">
            <RoomCompare />
          </Reveal>
          <p className="mt-6 text-center text-sm text-muted">
            Rates are per room per night and subject to availability. Check-in 12:00 PM · Check-out 11:00 AM.
          </p>
        </div>
      </section>

      <HelpChoosing />
    </>
  );
}
