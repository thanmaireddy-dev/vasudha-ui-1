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
