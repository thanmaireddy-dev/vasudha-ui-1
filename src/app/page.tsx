import { Journey } from "@/components/home/Journey";
import { RoomTour } from "@/components/home/RoomTour";
import {
  Amenities,
  GalleryStrip,
  LocationCta,
  OffersTeaser,
  RoomsShowcase,
  Welcome,
} from "@/components/home/HomeSections";

export default function Home() {
  return (
    <>
      <Journey />
      <Welcome />
      <RoomTour />
      <RoomsShowcase />
      <Amenities />
      <OffersTeaser />
      <GalleryStrip />
      <LocationCta />
    </>
  );
}
