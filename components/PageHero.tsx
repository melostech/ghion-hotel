import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}: PageHeroProps) {
  return (
    <section className="relative h-[52vh] min-h-[380px] w-full overflow-hidden bg-forest-deep">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover vintage-photo opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/60 to-forest-deep/70" />
      </div>
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="plaque justify-center text-gold-bright mb-5">{eyebrow}</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory max-w-3xl leading-[1.08]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-ivory/75 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
