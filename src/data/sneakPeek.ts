/**
 * Sneak Peek: the hotel, space by space.
 * Every photo and clip is Vasudha Stay Inn's own: photographs from vasudhastayinn.com
 * and the footage supplied by the hotel. Instagram posts are shown with Instagram's
 * official embed (nothing is downloaded from Instagram).
 */
import type { IconName } from "@/components/ui/Icon";
import { videos } from "./media";

export type SpaceMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
};

export type Hotspot = {
  /** Position on the frame, in percent. */
  x: number;
  y: number;
  title: string;
  text: string;
};

export type Space = {
  id: string;
  numeral: string;
  name: string;
  short: string;
  eyebrow: string;
  title: string;
  text: string;
  media: SpaceMedia[];
  hotspots?: Hotspot[];
  facts?: { icon: IconName; text: string }[];
};

const img = (src: string, alt: string, caption: string): SpaceMedia => ({ type: "image", src, alt, caption });

export const portal = {
  image: "/images/hotel-exterior.webp",
  imageAlt: "Vasudha Stay Inn's facade at dusk, its stone tower and gold signage lit against a deep blue sky",
};

export const spaces: Space[] = [
  {
    id: "entrance",
    numeral: "I",
    name: "The Grand Entrance",
    short: "Entrance",
    eyebrow: "Arrive on Karimnagar Road",
    title: "The Grand Entrance",
    text: "A contemporary address in Jagtial, with parking at the door and a welcome waiting at the front desk, day or night.",
    media: [
      img("/images/hotel-exterior.webp", "Vasudha Stay Inn's facade lit in warm gold at dusk, with the entrance steps and front doors", "The facade at dusk"),
      { type: "video", src: videos.exterior.src, poster: videos.exterior.poster, alt: videos.exterior.label, caption: "Arriving by day" },
    ],
    hotspots: [
      { x: 68, y: 47, title: "Vasudha Stay Inn", text: "Luxury Rooms, on Karimnagar Road opposite the Integrated Collector Office." },
      { x: 65, y: 80, title: "Main entrance", text: "Step in to the front desk, open 24 hours a day, seven days a week." },
      { x: 30, y: 92, title: "Arrival forecourt", text: "Parking at the property, so you can arrive with peace of mind." },
    ],
    facts: [
      { icon: "pin", text: "1-5, 230/2/1, Karimnagar Road, Jagtial" },
      { icon: "parking", text: "Parking at the property" },
      { icon: "clock", text: "Front desk open 24/7" },
    ],
  },
  {
    id: "guest-rooms",
    numeral: "II",
    name: "The Guest Rooms",
    short: "Guest Rooms",
    eyebrow: "Deluxe & Suite",
    title: "The Guest Rooms",
    text: "A calm, inviting space to come back to. Sink into a king bed, draw the curtains, and let the day slow down.",
    media: [
      img("/images/deluxe-room.webp", "Deluxe Room with a king bed, soft neutral linens and warm bedside lamps", "Deluxe Room"),
      img("/images/deluxe-room-detail.webp", "Deluxe Room from a second angle, showing its thoughtfully appointed interiors", "Deluxe Room · A closer look"),
      img("/images/suite-room.webp", "Suite Room with warm beige interiors, a king bed and a separate lounge area", "Suite Room"),
      img("/images/suite-room-detail.webp", "Suite Room lounge seen from a second angle", "Suite Room · Room to unwind"),
    ],
    hotspots: [
      { x: 70, y: 66, title: "King bed", text: "Every room category has a comfortable king bed with soft, neutral linens." },
      { x: 15, y: 54, title: "Warm lighting", text: "Soft bedside lamps and cove lighting for a restful evening." },
      { x: 86, y: 30, title: "Full-height curtains", text: "Draw them closed and let the day slow down." },
    ],
  },
  {
    id: "executive",
    numeral: "III",
    name: "The Executive Rooms",
    short: "Executive",
    eyebrow: "A little more room",
    title: "The Executive Rooms",
    text: "A generous layout with a comfortable king bed and a quiet corner to unwind, whether your day is meetings or exploring Jagtial.",
    media: [
      img("/images/executive-room.webp", "Executive Room with a king bed, warm cove lighting and full-height curtains", "Executive Room"),
      img("/images/executive-room-detail.webp", "Executive Room from a second angle, showing the seating corner", "Executive Room · The seating corner"),
    ],
    hotspots: [
      { x: 50, y: 13, title: "Cove lighting", text: "Warm light washes the ceiling for a soft, hotel-calm glow." },
      { x: 38, y: 64, title: "King bed", text: "Room for 2–3 guests, with a comfortable king bed." },
      { x: 6, y: 68, title: "Work desk", text: "A desk and chair for the emails that can't wait." },
    ],
  },
  {
    id: "common-areas",
    numeral: "IV",
    name: "The Common Areas",
    short: "Common Areas",
    eyebrow: "Corridors & lifts",
    title: "The Common Areas",
    text: "Warmly lit corridors with walnut doors and polished stone floors, with lift access on every floor.",
    media: [
      img("/images/hotel-corridor.webp", "Warmly lit corridor with walnut doors and polished stone floors", "The corridor"),
    ],
    // Positions are on the tall corridor frame, which shows the centre of the photograph.
    hotspots: [
      { x: 54, y: 46, title: "Quiet corridors", text: "Cove-lit ceilings guide you softly to your room." },
      { x: 17, y: 56, title: "Walnut doors", text: "Rich wood and brass, the first welcome to your room." },
      { x: 50, y: 88, title: "Polished stone floors", text: "Fresh, every day, with daily housekeeping." },
    ],
    facts: [
      { icon: "lift", text: "Lift access on every floor" },
      { icon: "camera", text: "CCTV security, around the clock" },
      { icon: "bolt", text: "Power backup" },
    ],
  },
  {
    id: "amenities",
    numeral: "V",
    name: "The Amenities",
    short: "Amenities",
    eyebrow: "The little things, taken care of",
    title: "The Amenities",
    text: "Stone vanities with illuminated mirrors, glass-enclosed showers, and everything you need for a comfortable stay.",
    media: [
      img("/images/bathroom-vanity.webp", "Stone bathroom vanity with a white basin and an illuminated mirror", "The vanity"),
      img("/images/walk-in-shower.webp", "Glass-enclosed walk-in shower with warm beige stone finishes", "The walk-in shower"),
    ],
  },
  {
    id: "experience",
    numeral: "VI",
    name: "The Hotel Experience",
    short: "Experience",
    eyebrow: "Walk through with us",
    title: "The Hotel Experience",
    text: "Our own walk-through of the rooms, and moments from the opening of Vasudha Stay Inn, as shared on Instagram.",
    media: [
      { type: "video", src: videos.roomTour.src, poster: videos.roomTour.poster, alt: videos.roomTour.label, caption: "Room tour" },
    ],
  },
];

/** Public posts from @vasudhastayinn, shown with Instagram's official embed. */
export const instagram = {
  handle: "vasudhastayinn",
  profile: "https://www.instagram.com/vasudhastayinn/",
  posts: [
    { code: "DfKPOIPJgxj", kind: "Reel", title: "The building, from Karimnagar Road", date: "31 October 2026" },
    { code: "DfKLDwIiRdY", kind: "Photos", title: "Opening day: the puja", date: "31 October 2026" },
    { code: "DfKKekdCXLZ", kind: "Photos", title: "Opening day: the ribbon-cutting", date: "31 October 2026" },
  ],
};
