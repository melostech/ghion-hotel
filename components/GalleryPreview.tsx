import Image from "next/image";
import Button from "@/components/ui/Button";

const GALLERY_PREVIEW = [
  { src: "/images/hero/garden-pool.jpg", alt: "The gardens and pool" },
  { src: "/images/jazz/jazz-village-exterior.jpg", alt: "African Jazz Village" },
  { src: "/images/rooms/room-interior.jpg", alt: "A guest room" },
  { src: "/images/jazz/jazz-performance.jpg", alt: "A live performance at African Jazz Village" },
  { src: "/images/rooms/bungalow-1.jpg", alt: "Bungalow accommodation" },
  { src: "/images/history/archival-1960.jpg", alt: "An archival photograph of the property" },
];

export default function GalleryPreview() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="plaque mb-5">Gallery</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-walnut">
              Grounds, rooms, and a little history
            </h2>
          </div>
          <Button href="/gallery" variant="outline-dark" className="shrink-0">
            View Full Gallery
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {GALLERY_PREVIEW.map((item, i) => (
            <div
              key={item.src}
              className={`relative overflow-hidden gold-frame ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover vintage-photo hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 400px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
