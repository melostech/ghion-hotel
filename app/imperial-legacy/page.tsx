import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import HallOfTime from "@/components/HallOfTime";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Imperial Legacy | Ghion Hotel",
  description:
    "The history of Ghion Hotel, from an imperial residence built for Prince Sahle Selassie to Addis Ababa's Garden Palace Hotel.",
};

export default function ImperialLegacyPage() {
  return (
    <>
      <PageHero
        eyebrow="History"
        title="The Imperial Legacy"
        description="From a private residence of the Imperial family to the Garden Palace Hotel of East Africa."
        image="/images/history/archival-1960.jpg"
      />

      <section className="aged-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <div className="md:order-2 relative gold-frame">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden">
              <Image
                src="/images/history/ghion-imperial-postcard.jpg"
                alt="An archival postcard view of Ghion Hotel"
                fill
                className="object-cover vintage-photo"
                sizes="(max-width: 768px) 90vw, 420px"
              />
            </div>
          </div>

          <div className="md:order-1">
            <p className="plaque mb-5">Origins</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-walnut mb-6">
              A residence built for Prince Sahle Selassie
            </h2>
            <div className="tricolor-rule mb-6" aria-hidden />
            <p className="text-walnut/80 leading-relaxed mb-4">
              Before it welcomed a single guest, the estate that would
              become Ghion Hotel was a private residence, built on the
              orders of Emperor Haile Selassie I for Prince Sahle Selassie,
              standing beside the Imperial family&rsquo;s Jubilee Palace.
            </p>
            <p className="text-walnut/80 leading-relaxed mb-4">
              In 1951, the residence opened its gates to travellers for the
              first time. Its sweeping lawns, mature gardens, and low,
              palatial architecture quickly earned it a name that has
              followed it ever since &mdash; the{" "}
              <span className="italic">
                Garden Palace Hotel of East Africa.
              </span>
            </p>
            <p className="text-walnut/80 leading-relaxed">
              Some details of the estate&rsquo;s original design &mdash;
              including its architect &mdash; remain unrecorded. Where the
              historical record is uncertain, we say so rather than fill
              the silence.
            </p>
          </div>
        </div>
      </section>

      <HallOfTime />

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="plaque justify-center mb-5">Continue the Story</p>
          <h2 className="font-display text-3xl md:text-4xl text-walnut mb-8 leading-[1.15]">
            Step inside the African Jazz Village, still playing today
          </h2>
          <Button href="/african-jazz-village" variant="outline-dark">
            Visit African Jazz Village
          </Button>
        </div>
      </section>
    </>
  );
}
