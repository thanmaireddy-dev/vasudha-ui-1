import type { IconName } from "@/components/ui/Icon";

export const amenities: { icon: IconName; title: string; note: string }[] = [
  { icon: "wifi", title: "Free Wi-Fi", note: "Stay connected" },
  { icon: "snowflake", title: "Air-conditioned Rooms", note: "Your comfort, all year" },
  { icon: "bell", title: "Room Service", note: "On request" },
  { icon: "lift", title: "Lift Access", note: "Ease on every floor" },
  { icon: "parking", title: "Parking Facility", note: "Arrive with peace of mind" },
  { icon: "camera", title: "CCTV Security", note: "Care around the clock" },
  { icon: "bolt", title: "Power Backup", note: "Uninterrupted comfort" },
  { icon: "sparkle", title: "Daily Housekeeping", note: "Fresh, every day" },
  { icon: "clock", title: "24/7 Front Desk", note: "Always here for you" },
  { icon: "shield", title: "Safe & Secure Stay", note: "Feel right at home" },
];

export const offers = [
  {
    tag: "Weekend stay",
    eyebrow: "For a short, restful escape",
    title: "Weekend Getaway",
    text: "A change of pace, a comfortable room, and a little time for yourself. Make Jagtial your weekend address.",
    cta: "Plan your stay",
    href: "/booking",
  },
  {
    tag: "Long stay",
    eyebrow: "A comfortable base for longer visits",
    title: "Extended Stay",
    text: "Settle into your own space for a longer visit. Speak with our team about your dates and extended-stay rates.",
    cta: "Enquire about a stay",
    href: "/contact",
  },
  {
    tag: "Group booking",
    eyebrow: "For business trips and shared plans",
    title: "Corporate & Group Stays",
    text: "Travelling together for work or a special occasion? Let our team help you explore rooms for your group.",
    cta: "Enquire for your group",
    href: "/contact",
  },
] as const;
