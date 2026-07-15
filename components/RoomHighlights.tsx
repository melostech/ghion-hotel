import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const ROOMS = [
  {
    name: "Imperial Block",
    description:
      "The hotel's original wing — classic rooms with garden views, close to the main lobby and restaurant.",
    image: "/images/rooms/room-interior.jpg",
  },
  {
    name: "Bungalow Rooms",
    description:
      "Traditional round-house style accommodation set among the gardens, for a quieter stay.",
    image: "/images/rooms/bungalow-1.jpg",
  },
  {
    name: "Demera Villa Apartments",
    description:
      "Spacious apartment-style suites suited to longer stays and families.",
    image: "/images/rooms/bungalow-2.jpg",
  },
  {
    name: "New Wing",
    description:
      "The hotel's more recently renovated rooms, combining modern comfort with the same grounds and grace.",
    image: "/images/rooms/lobby.jpg",
  },
];

export default function RoomHighlights() {
  return (
    <section className="aged-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="plaque mb-5">Rooms &amp; Suites</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-walnut">
              A room for every kind of stay
            </h2>
          </div>
          <Button href="/rooms" variant="outline-dark" className="shrink-0">
            View All Rooms
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-walnut">
          {ROOMS.map((room) => (
            <Card
              key={room.name}
              href="/rooms"
              image={room.image}
              imageAlt={room.name}
              title={room.name}
              description={room.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
