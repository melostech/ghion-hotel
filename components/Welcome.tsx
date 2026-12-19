import Image from "next/image";

export default function Welcome() {
  return (
    <section className="aged-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <div className="relative gold-frame">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden">
            <Image
              src="/images/history/ghion-imperial-postcard.jpg"
              alt="An archival postcard view of Ghion Hotel"
              fill
              className="object-cover vintage-photo"
              sizes="(max-width: 768px) 90vw, 420px"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 sm:right-4 bg-ivory border border-gold/50 px-5 py-3 shadow-lg flex items-center gap-3">
            <span className="tricolor-ribbon" aria-hidden>
              <span></span><span></span><span></span>
            </span>
            <span className="text-xs tracking-[0.14em] uppercase text-walnut/70">
              A Registry Since 1951
            </span>
          </div>
        </div>

        <div>
          <p className="plaque mb-5">Welcome to Ghion Hotel</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-walnut mb-6">
            Where Ethiopian hospitality has kept its promise for over
            seventy years
          </h2>
          <div className="tricolor-rule mb-6" aria-hidden />
          <p className="text-walnut/80 leading-relaxed mb-4">
            What began as a residence built by Emperor Haile Selassie I for
            Prince Sahle Selassie was opened to guests in 1951, becoming
            known across the region as the &ldquo;Garden Palace Hotel of East
            Africa.&rdquo; Set beside the former Jubilee Palace in the heart
            of Addis Ababa, its halls have welcomed heads of state,
            diplomats, and travellers for generations.
          </p>
          <p className="text-walnut/80 leading-relaxed mb-8">
            Today the same sprawling gardens, low-rise verandas, and
            unhurried grace remain &mdash; alongside the African Jazz
            Village, the storied home of Ethio-jazz within these grounds.
            Ghion is not simply a place to stay; it is a place that
            remembers.
          </p>
          <a
            href="/imperial-legacy"
            className="inline-flex items-center gap-2 text-sm tracking-[0.14em] uppercase font-semibold text-burgundy hover:text-eth-red transition-colors"
          >
            Read the Imperial Legacy
            <span aria-hidden>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
