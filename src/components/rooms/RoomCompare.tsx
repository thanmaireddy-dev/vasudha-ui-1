import Link from "next/link";
import { rooms, formatPrice } from "@/data/rooms";
import { Icon } from "@/components/ui/Icon";

const yes = (
  <>
    <Icon name="check" size={18} className="mx-auto text-gold-500" />
    <span className="sr-only">Included</span>
  </>
);
const no = (
  <>
    <span aria-hidden="true" className="text-beige-400">—</span>
    <span className="sr-only">Not included</span>
  </>
);

/** Side-by-side comparison as a real data table (scrolls sideways on small screens). */
export function RoomCompare() {
  const rows: { label: string; cells: React.ReactNode[] }[] = [
    { label: "Guests", cells: rooms.map((r) => r.guests) },
    { label: "Bed", cells: rooms.map((r) => r.bed) },
    { label: "Lounge area", cells: rooms.map((r) => (r.amenities.includes("Lounge area") ? yes : no)) },
    { label: "Air conditioning & LED TV", cells: rooms.map(() => yes) },
    { label: "High-speed Wi-Fi", cells: rooms.map(() => yes) },
    { label: "Daily housekeeping", cells: rooms.map(() => yes) },
    { label: "Ideal for", cells: rooms.map((r) => r.idealFor.replace("Ideal for ", "")) },
  ];

  return (
    <div className="relative overflow-x-auto rounded-[1.6rem] border border-beige-200 bg-beige-50 shadow-soft" tabIndex={0} role="region" aria-label="Room comparison table">
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <caption className="sr-only">Compare Deluxe, Executive and Suite rooms</caption>
        <thead>
          <tr className="border-b border-beige-200">
            <th scope="col" className="p-6 align-bottom">
              <span className="eyebrow text-[0.62rem] text-muted">Room</span>
            </th>
            {rooms.map((r) => (
              <th key={r.id} scope="col" className="p-6 text-center align-bottom">
                <Link href={`/rooms/${r.id}`} className="display text-2xl text-plum-900 hover:text-plum-600">
                  {r.name}
                </Link>
                <p className="mt-1 text-sm font-normal text-muted">from {formatPrice(r.price)}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-beige-200 last:border-0 even:bg-beige-100/60">
              <th scope="row" className="px-6 py-4 text-sm font-medium text-plum-900">
                {row.label}
              </th>
              {row.cells.map((c, i) => (
                <td key={i} className="px-6 py-4 text-center text-sm text-muted">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
