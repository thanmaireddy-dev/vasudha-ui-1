/** Hotel footage supplied by the client (Phase 2). Portrait 450×798, silent, H.264. */
export const videos = {
  roomTour: {
    src: "/videos/room-tour.mp4",
    poster: "/videos/room-tour-poster.jpg",
    label:
      "Video walk-through of Vasudha Stay Inn rooms: a queen room with wardrobe and seating, a double room with a lit headboard, and a twin room with a work desk",
    duration: 18,
  },
  exterior: {
    src: "/videos/exterior-day.mp4",
    poster: "/videos/exterior-day-poster.jpg",
    label:
      "Slow aerial reveal of the Vasudha Stay Inn building and its entrance steps on Karimnagar Road in daylight",
    duration: 2,
  },
} as const;

export type GalleryCategory = "Rooms" | "Exterior" | "Common Areas" | "Amenities" | "Videos";

export type GalleryItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  /** Layout hint for the masonry grid */
  shape: "wide" | "tall" | "square";
};

export const gallery: GalleryItem[] = [
  {
    type: "image",
    src: "/images/hotel-exterior.webp",
    alt: "Vasudha Stay Inn's contemporary facade lit in warm gold at dusk",
    caption: "A warm welcome",
    category: "Exterior",
    shape: "wide",
  },
  {
    type: "video",
    src: videos.roomTour.src,
    poster: videos.roomTour.poster,
    alt: videos.roomTour.label,
    caption: "Room tour · Step inside",
    category: "Videos",
    shape: "tall",
  },
  {
    type: "image",
    src: "/images/deluxe-room.webp",
    alt: "Deluxe Room with a king bed, soft neutral linens and warm bedside lamps",
    caption: "Deluxe Room",
    category: "Rooms",
    shape: "square",
  },
  {
    type: "image",
    src: "/images/executive-room.webp",
    alt: "Executive Room with a king bed, warm cove lighting and full-height curtains",
    caption: "Executive Room",
    category: "Rooms",
    shape: "square",
  },
  {
    type: "image",
    src: "/images/hotel-corridor.webp",
    alt: "Warmly lit corridor with walnut doors and polished stone floors",
    caption: "Spaces to feel at home",
    category: "Common Areas",
    shape: "wide",
  },
  {
    type: "image",
    src: "/images/suite-room.webp",
    alt: "Suite Room with warm beige interiors, a king bed and a separate lounge area",
    caption: "Suite Room",
    category: "Rooms",
    shape: "wide",
  },
  {
    type: "video",
    src: videos.exterior.src,
    poster: videos.exterior.poster,
    alt: videos.exterior.label,
    caption: "Arriving on Karimnagar Road",
    category: "Videos",
    shape: "tall",
  },
  {
    type: "image",
    src: "/images/bathroom-vanity.webp",
    alt: "Stone bathroom vanity with a white basin and an illuminated mirror",
    caption: "Thoughtful everyday essentials",
    category: "Amenities",
    shape: "tall",
  },
  {
    type: "image",
    src: "/images/deluxe-room-detail.webp",
    alt: "Deluxe Room from a second angle, showing its thoughtfully appointed interiors",
    caption: "Deluxe Room · A closer look",
    category: "Rooms",
    shape: "square",
  },
  {
    type: "image",
    src: "/images/executive-room-detail.webp",
    alt: "Executive Room from a second angle, showing the seating corner",
    caption: "Executive Room · A closer look",
    category: "Rooms",
    shape: "square",
  },
  {
    type: "image",
    src: "/images/walk-in-shower.webp",
    alt: "Glass-enclosed walk-in shower with warm beige stone finishes",
    caption: "Refresh and unwind",
    category: "Amenities",
    shape: "tall",
  },
  {
    type: "image",
    src: "/images/suite-room-detail.webp",
    alt: "Suite Room lounge seen from a second angle",
    caption: "Suite Room · Room to unwind",
    category: "Rooms",
    shape: "wide",
  },
];

export const galleryCategories: ("All" | GalleryCategory)[] = [
  "All",
  "Rooms",
  "Exterior",
  "Common Areas",
  "Amenities",
  "Videos",
];
