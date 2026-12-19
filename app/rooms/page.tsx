import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { ROOM_CATEGORIES } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Rooms & Suites | Ghion Hotel",
  description:
    "Explore Ghion Hotel's five room categories, from the historic Imperial Block to the garden Bungalow rooms and family villa apartments.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Rooms & Suites"
        description="Five ways to stay at Ghion, from the historic Imperial Block to garden-facing villa apartments."
        image="/images/rooms/lobby.jpg"
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-walnut mb-20">
            {ROOM_CATEGORIES.map((room) => (
              <Card
                key={room.slug}
                href={`/rooms/${room.slug}`}
                image={room.heroImage}
                imageAlt={room.name}
                eyebrow={room.tagline}
                title={room.name}
                description={`${room.roomTypes.length} room type${
                  room.roomTypes.length > 1 ? "s" : ""
                } available`}
              />
            ))}
          </div>

          <div className="border border-gold/30 px-8 py-10 md:px-12 md:py-12 text-center">
            <p className="plaque justify-center mb-4">Rates &amp; Availability</p>
            <h2 className="font-display text-2xl md:text-3xl text-walnut mb-4">
              Current rates and availability are confirmed directly with our
              reservations desk
            </h2>
            <p className="text-walnut/70 max-w-xl mx-auto mb-8">
              Use the availability search on our homepage, or contact us
              directly for group bookings and special requests.
            </p>
            <Button href="/booking" variant="outline-dark">
              Check Availability
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
