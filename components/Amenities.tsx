import Image from "next/image";

const AMENITIES = [
  {
    name: "Restaurant",
    description:
      "Ethiopian and international dishes served beneath the hotel's original dining hall ceilings.",
    image: "/images/rooms/lobby.jpg",
    accent: "var(--color-eth-green)",
  },
  {
    name: "Tikule Bar",
    description:
      "A garden-facing retreat for a quiet drink beneath the trees, named for the traditional tikul huts nearby.",
    image: "/images/garden/garden-path.jpg",
    accent: "var(--color-eth-yellow)",
  },
  {
    name: "Unity Bar",
    description:
      "Ethiopian hospitality at its most welcoming, in one of the hotel's traditional round-house structures.",
    image: "/images/rooms/bungalow-1.jpg",
    accent: "var(--color-eth-red)",
  },
  {
    name: "Swimming Bar",
    description:
      "Poolside service beside the hotel's storied outdoor pool, framed by palms and open sky.",
    image: "/images/garden/indoor-pool.jpg",
    accent: "var(--color-eth-green)",
  },
  {
    name: "Massage & Sauna",
    description:
      "A quiet corner of the grounds set aside for rest, steam, and slow afternoons.",
    image: "/images/rooms/bungalow-2.jpg",
    accent: "var(--color-eth-yellow)",
  },
];

export default function Amenities() {
  return (
    <section className="bg-forest-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="plaque mb-5">On the Grounds</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ivory">
            Five rooms of the hotel worth lingering in
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((item) => (
            <div key={item.name} className="group">
              <div className="relative aspect-[4/3] overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover vintage-photo transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                <span
                  className="absolute top-0 left-6 w-1 h-8"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden
                />
              </div>
              <h3 className="font-display text-xl text-ivory mb-2">
                {item.name}
              </h3>
              <p className="text-sm text-ivory/65 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          <div className="border border-gold/30 flex flex-col justify-center items-start p-8 gap-4">
            <span className="tricolor-ribbon" aria-hidden>
              <span></span><span></span><span></span>
            </span>
            <p className="font-display text-xl text-ivory">
              A full account of the grounds
            </p>
            <p className="text-sm text-ivory/60 leading-relaxed">
              Gardens, the Olympic-style pool, and the African Jazz Village
              each have their own story to tell.
            </p>
            <a
              href="/gardens"
              className="text-xs tracking-[0.14em] uppercase font-semibold text-gold hover:text-eth-yellow transition-colors"
            >
              Explore the Grounds &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
