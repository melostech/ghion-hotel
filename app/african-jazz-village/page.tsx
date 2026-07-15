import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import JazzTimeline from "@/components/JazzTimeline";
import EqualizerBars from "@/components/EqualizerBars";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "African Jazz Village | Ghion Hotel",
  description:
    "African Jazz Village, founded by Dr. Mulatu Astatke inside Ghion Hotel, has been Addis Ababa's home for Ethio-jazz since 2013.",
};

export default function AfricanJazzVillagePage() {
  return (
    <>
      <PageHero
        eyebrow="On the Grounds"
        title="African Jazz Village"
        description="A living stage for Ethio-jazz, founded by Dr. Mulatu Astatke inside the grounds of Ghion Hotel."
        image="/images/jazz/jazz-village-exterior.jpg"
      />

      <section className="bg-forest-deep py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <div className="relative gold-frame">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden">
              <Image
                src="/images/jazz/jazz-performance.jpg"
                alt="A live Ethio-jazz performance at African Jazz Village"
                fill
                className="object-cover vintage-photo"
                sizes="(max-width: 768px) 90vw, 420px"
              />
            </div>
          </div>

          <div>
            <p className="plaque mb-5">The Father of Ethio-Jazz</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ivory mb-6">
              Where Dr. Mulatu Astatke brought Ethio-jazz home
            </h2>
            <EqualizerBars className="mb-6" />
            <p className="text-ivory/70 leading-relaxed mb-4">
              Dr. Mulatu Astatke &mdash; the first African student ever
              admitted to Boston&rsquo;s Berklee College of Music, and
              widely credited as the father of Ethio-jazz &mdash; spent
              decades fusing Ethiopian scales with jazz, Latin rhythm, and
              funk. In 2013, he opened African Jazz Village inside Ghion
              Hotel: an intimate venue for the genre he built, in the city
              where he built it.
            </p>
            <p className="text-ivory/70 leading-relaxed">
              After a renovation by BGI Ethiopia, the venue reopened to
              Astatke in 2021 and continues to host live Ethio-jazz
              performances today &mdash; carrying the sound forward for a
              new generation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest-deep pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
          <p className="plaque justify-center mb-5">Set the Mood</p>
          <h2 className="font-display text-3xl md:text-4xl text-ivory mb-3 leading-[1.15]">
            &ldquo;Y&egrave;k&egrave;rmo S&egrave;w&rdquo;
          </h2>
          <p className="text-ivory/60 text-sm mb-8">
            Mulatu Astatke &mdash; one of Ethio-jazz&rsquo;s best-known
            recordings, official upload via YouTube
          </p>
          <div className="relative aspect-video gold-frame overflow-hidden max-w-xl mx-auto">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/aTETVZPzkVU"
              title="Y\u00e8k\u00e8rmo S\u00e8w \u2014 Mulatu Astatke"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <JazzTimeline />

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="plaque justify-center mb-5">Plan Your Visit</p>
          <h2 className="font-display text-3xl md:text-4xl text-walnut mb-4 leading-[1.15]">
            Hear it for yourself
          </h2>
          <p className="text-walnut/70 leading-relaxed mb-8 max-w-xl mx-auto">
            African Jazz Village hosts live performances throughout the
            week. Contact the hotel directly for the current schedule and
            table reservations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="outline-dark">
              Contact Us
            </Button>
            <Button href="/booking" variant="primary">
              Reserve Your Stay
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
