import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, BedDouble } from "lucide-react";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";
import { ROOM_CATEGORIES, getRoomCategory } from "@/lib/rooms";

export function generateStaticParams() {
  return ROOM_CATEGORIES.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomCategory(slug);
  if (!room) return {};
  return {
    title: `${room.name} | Ghion Hotel`,
    description: room.tagline,
  };
}

export default async function RoomCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomCategory(slug);
  if (!room) notFound();

  return (
    <>
      <PageHero
        eyebrow="Rooms & Suites"
        title={room.name}
        description={room.tagline}
        image={room.heroImage}
      />

      <section className="aged-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-14 md:gap-20">
          <div>
            <p className="plaque mb-5">About This Room</p>
            {room.description.map((p, i) => (
              <p key={i} className="text-walnut/80 leading-relaxed mb-4">
                {p}
              </p>
            ))}

            <div className="mt-8">
              <p className="text-[0.7rem] tracking-[0.14em] uppercase text-walnut/50 mb-3 flex items-center gap-2">
                <BedDouble size={14} className="text-gold" />
                Room Types
              </p>
              <ul className="space-y-2">
                {room.roomTypes.map((type) => (
                  <li
                    key={type}
                    className="text-walnut/80 text-sm border-b border-stone-light/50 pb-2"
                  >
                    {type}
                  </li>
                ))}
              </ul>
            </div>

            <Button href="/booking" variant="outline-dark" className="mt-8">
              Check Availability
            </Button>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {room.gallery.map((img) => (
                <div
                  key={img}
                  className="relative aspect-[3/4] gold-frame overflow-hidden"
                >
                  <Image
                    src={img}
                    alt={room.name}
                    fill
                    className="object-cover vintage-photo"
                    sizes="(max-width: 768px) 45vw, 300px"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 border border-gold/30 p-6">
              <p className="text-[0.7rem] tracking-[0.14em] uppercase text-walnut/50 mb-4">
                Features
              </p>
              <ul className="space-y-2.5">
                {room.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-walnut/80"
                  >
                    <Check size={15} className="text-gold mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
