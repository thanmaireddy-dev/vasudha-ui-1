/**
 * Static content for Vasudha Stay Inn.
 * Sourced from the live reference site (vasudhastayinn.com) — no backend.
 */
export const site = {
  name: "Vasudha Stay Inn",
  shortName: "Vasudha",
  tagline: "Luxury Rooms",
  city: "Jagtial",
  region: "Jagtial, Telangana",
  description:
    "A modern and comfortable stay with premium rooms, warm hospitality, and a convenient location in Jagtial.",
  roomCount: 50,
  phone: {
    display: "98664 42727",
    intl: "+91 98664 42727",
    href: "tel:+919866442727",
  },
  whatsapp: "https://wa.me/919866442727",
  email: "book@vasudhastayinn.com",
  address: [
    "1-5, 230/2/1, Karimnagar Road",
    "Opp. Integrated Collector Office",
    "Govindpalli, Jagtial, Telangana – 505327",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vasudha+Stay+Inn+Jagtial+Telangana",
  checkIn: "12:00 PM",
  checkOut: "11:00 AM",
} as const;

export const navLinks = [
  { href: "/rooms", label: "Rooms" },
  { href: "/sneak-peek", label: "Sneak Peek" },
  { href: "/offers", label: "Offers" },
  { href: "/about", label: "About" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Our Rooms" },
  { href: "/sneak-peek", label: "Sneak Peek" },
  { href: "/about", label: "About Us" },
  { href: "/offers", label: "Offers & Stays" },
  { href: "/policies", label: "Policies & FAQ" },
] as const;

export const highlights = [
  { value: "50", label: "Well-appointed rooms" },
  { value: "Prime Location", label: "In Jagtial" },
  { value: "Modern & Clean", label: "Thoughtful in every detail" },
  { value: "24/7", label: "Here whenever you need us" },
] as const;

export const landmarks = [
  { name: "Integrated Collector Office", note: "Opposite the property" },
  { name: "Ganesh Temple", note: "Adjacent to the property" },
  { name: "Karimnagar Road", note: "Our approach road" },
] as const;
