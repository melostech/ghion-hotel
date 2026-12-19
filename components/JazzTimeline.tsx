const TRACKS = [
  {
    year: "1943",
    title: "Born in Jimma",
    note: "Mulatu Astatke is born in Jimma, Ethiopia, later trained in Wales, London, and Boston.",
  },
  {
    year: "1963",
    title: "First African Student at Berklee",
    note: "Astatke enrolls at Berklee College of Music in Boston \u2014 the first African student in the school's history.",
  },
  {
    year: "1966",
    title: "Afro-Latin Soul",
    note: "His debut recordings in New York fuse Ethiopian modes with jazz and Latin rhythm, and the term \u201cEthio-jazz\u201d is born.",
  },
  {
    year: "1968",
    title: "Return to Addis Ababa",
    note: "Astatke returns home, bringing Ethio-jazz to Ethiopia's music scene during its Golden Age.",
  },
  {
    year: "1972\u201374",
    title: "Mulatu of Ethiopia & Yekatit Ethio-Jazz",
    note: "Landmark recordings blend traditional Ethiopian scales with American jazz, funk, and soul.",
  },
  {
    year: "1973",
    title: "A Night with Duke Ellington",
    note: "Astatke performs as a guest with Duke Ellington's orchestra during its tour of Ethiopia.",
  },
  {
    year: "1998",
    title: "Rediscovery via \u00c9thiopiques",
    note: "Buda Musique's \u00c9thiopiques Vol. 4 introduces Astatke's work to a new international audience.",
  },
  {
    year: "2005",
    title: "Broken Flowers",
    note: "Jim Jarmusch's film brings Astatke's music to millions of new listeners worldwide.",
  },
  {
    year: "2012",
    title: "Honorary Doctorate",
    note: "Berklee College of Music awards Astatke an honorary Doctor of Music degree.",
  },
  {
    year: "2013",
    title: "African Jazz Village Opens",
    note: "On November 15, Astatke launches African Jazz Village inside Ghion Hotel \u2014 a home for Ethio-jazz in Addis Ababa.",
  },
  {
    year: "2021",
    title: "Renovated & Reopened",
    note: "BGI Ethiopia rebuilds the venue and hands it back to Astatke on July 3, keeping the music playing.",
  },
];

export default function JazzTimeline() {
  return (
    <section className="aged-paper py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="plaque justify-center mb-5">Liner Notes</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-walnut leading-[1.1]">
            The story of Ethio-Jazz, track by track
          </h2>
        </div>

        <ol className="border-t border-gold/30">
          {TRACKS.map((t, i) => (
            <li
              key={t.title}
              className="border-b border-gold/20 py-5 flex gap-5 sm:gap-8 items-start"
            >
              <span className="font-display italic text-gold text-lg sm:text-xl w-9 sm:w-12 shrink-0 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <h3 className="font-display text-lg text-walnut">
                    {t.title}
                  </h3>
                  <span className="text-xs tracking-[0.14em] uppercase text-burgundy">
                    {t.year}
                  </span>
                </div>
                <p className="text-sm text-walnut/70 leading-relaxed">
                  {t.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
