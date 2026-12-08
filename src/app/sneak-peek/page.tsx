import type { Metadata } from "next";
import { SneakPeek } from "@/components/sneak-peek/SneakPeek";

export const metadata: Metadata = {
  title: "Sneak Peek",
  description:
    "Step inside Vasudha Stay Inn before you arrive: walk from the grand entrance through the guest rooms, executive rooms, corridors and amenities in real photographs and footage of the hotel.",
};

export default function SneakPeekPage() {
  return <SneakPeek />;
}
