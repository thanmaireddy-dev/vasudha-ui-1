export type Room = {
  id: "deluxe" | "executive" | "suite";
  name: string;
  eyebrow: string;
  guests: string;
  maxGuests: number;
  bed: string;
  price: number;
  summary: string;
  description: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  detailImage: string;
  amenities: string[];
};

const baseAmenities = [
  "Air conditioning",
  "LED TV",
  "High-speed Wi-Fi",
  "Wardrobe",
  "Attached bathroom",
  "Complimentary toiletries",
  "Room service on request",
  "Daily housekeeping",
];

export const rooms: Room[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    eyebrow: "A comfortable retreat",
    guests: "2 Guests",
    maxGuests: 2,
    bed: "King bed",
    price: 2699,
    summary:
      "A little quiet. A lot of comfort. Your own thoughtfully appointed space to unwind.",
    description:
      "A calm, inviting space to come back to. Sink into a comfortable king bed, draw the curtains, and let the day slow down. Warm lighting and thoughtful essentials make our Deluxe Room an easy choice for a restful visit to Jagtial.",
    idealFor: "Ideal for solo travellers & couples",
    image: "/images/deluxe-room.webp",
    imageAlt:
      "Deluxe Room at Vasudha Stay Inn with a king bed, soft linens and warm ambient lighting",
    detailImage: "/images/deluxe-room-detail.webp",
    amenities: baseAmenities,
  },
  {
    id: "executive",
    name: "Executive Room",
    eyebrow: "Space to feel at home",
    guests: "2–3 Guests",
    maxGuests: 3,
    bed: "King bed",
    price: 3199,
    summary:
      "More room to settle in, with considered details that make every stay feel effortless.",
    description:
      "Make yourself a little more at home. Our Executive Room pairs a generous layout with a comfortable king bed and a quiet corner to unwind. Whether your day is filled with meetings or exploring Jagtial, there is room here to settle in.",
    idealFor: "Ideal for business trips & small families",
    image: "/images/executive-room.webp",
    imageAlt:
      "Executive Room at Vasudha Stay Inn with a king bed, cove lighting and full-height curtains",
    detailImage: "/images/executive-room-detail.webp",
    amenities: baseAmenities,
  },
  {
    id: "suite",
    name: "Suite Room",
    eyebrow: "A more generous stay",
    guests: "3–4 Guests",
    maxGuests: 4,
    bed: "King bed",
    price: 4499,
    summary:
      "An elevated stay with generous space, warm interiors, and a little extra indulgence.",
    description:
      "A little extra space makes all the difference. With a welcoming lounge area, a comfortable king bed, and warm, considered interiors, our Suite offers a relaxed setting for longer visits and time together.",
    idealFor: "Ideal for families & longer stays",
    image: "/images/suite-room.webp",
    imageAlt:
      "Suite Room at Vasudha Stay Inn with warm beige interiors, a king bed and a lounge area",
    detailImage: "/images/suite-room-detail.webp",
    amenities: [...baseAmenities, "Lounge area"],
  },
];

export const formatPrice = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;
