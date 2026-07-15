import Image from "next/image";

const ROMAN = ["I", "II", "III", "IV", "V"];

type Milestone = {
  year: string;
  title: string;
  description: string;
  image?: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "Before 1951",
    title: "An Imperial Residence",
    description:
      "The estate began as a private residence built by Emperor Haile Selassie I for Prince Sahle Selassie, standing beside what was then the Jubilee Palace in the heart of Addis Ababa.",
    image: "/images/history/archival-1960.jpg",
  },
  {
    year: "1951",
    title: "The Garden Palace Opens",
    description:
      "The residence opened its doors as a hotel, quickly becoming known across the region as the \u201cGarden Palace Hotel of East Africa\u201d for its sweeping gardens and low-rise, palatial architecture.",
    image: "/images/history/ghion-imperial-postcard.jpg",
  },
  {
    year: "1960s",
    title: "A City of Diplomacy",
    description:
      "As Addis Ababa rose to prominence \u2014 culminating in the founding of the Organization of African Unity in 1963 \u2014 Ghion stood among the city's leading hotels, hosting travellers, officials, and dignitaries drawn to the capital.",
  },
  {
    year: "Est. by Mulatu Astatke",
    title: "The African Jazz Village",
    description:
      "Within the hotel's grounds, Dr. Mulatu Astatke \u2014 the father of Ethio-jazz \u2014 built a home for the music he pioneered. Renovated and reopened in 2021, the African Jazz Village remains an intimate stage for Ethiopian jazz today.",
    image: "/images/jazz/jazz-village-exterior.jpg",
  },
  {
    year: "Today",
    title: "Present-Day Ghion",
    description:
      "The gardens remain. The grace remains. Ghion continues to welcome a new generation of guests to Addis Ababa, carrying its history forward one stay at a time.",
    image: "/images/hero/garden-pool.jpg",
  },
];

export default function HallOfTime() {
  return (
    <section className="bg-forest-deep py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center mb-20">
          <p className="plaque justify-center mb-5">The Hall of Time</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ivory leading-[1.1]">
            A corridor of rooms, each one a milestone
          </h2>
        </div>

        <div className="relative">
          {/* Corridor line */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gold/25 -translate-x-1/2"
            aria-hidden
          />

          <ol className="space-y-16 md:space-y-24">
            {MILESTONES.map((m, i) => {
              const alignRight = i % 2 === 1;
              return (
                <li
                  key={m.title}
                  className={`relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${
                    alignRight ? "" : ""
                  }`}
                >
                  {/* Node */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold z-10 items-center justify-center"
                    aria-hidden
                  >
                    <span className="w-6 h-6 rounded-full border border-gold/40 absolute" />
                  </div>

                  <div className={alignRight ? "md:order-2" : "md:order-1 md:text-right"}>
                    {m.image ? (
                      <div className="relative aspect-[4/3] gold-frame overflow-hidden">
                        <Image
                          src={m.image}
                          alt={m.title}
                          fill
                          className="object-cover vintage-photo"
                          sizes="(max-width: 768px) 90vw, 480px"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] border border-gold/25 flex items-center justify-center">
                        <span className="tricolor-ribbon" aria-hidden>
                          <span></span><span></span><span></span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className={alignRight ? "md:order-1 md:text-right" : "md:order-2"}>
                    <p className="text-[0.7rem] tracking-[0.2em] uppercase text-gold mb-2">
                      Room {ROMAN[i]} &middot; {m.year}
                    </p>
                    <h3 className="font-display text-2xl text-ivory mb-3">
                      {m.title}
                    </h3>
                    <p className="text-sm text-ivory/65 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
