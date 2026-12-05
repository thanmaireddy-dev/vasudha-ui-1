import { Journey } from "@/components/home/Journey";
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
      <RoomsShowcase />
      <Amenities />
      <OffersTeaser />
      <GalleryStrip />
      <LocationCta />
    </>
  );
}
