import Image from "next/image";
import Button from "@/components/ui/Button";

export default function CallToAction() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-forest-deep">
      <div className="absolute inset-0">
        <Image
          src="/images/garden/garden-path.jpg"
          alt=""
          fill
          className="object-cover vintage-photo opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest-deep/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <span className="tricolor-ribbon mx-auto mb-6" aria-hidden>
          <span></span><span></span><span></span>
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ivory mb-6">
          Your stay at Ghion begins with a single reservation
        </h2>
        <p className="text-ivory/70 leading-relaxed mb-10 max-w-xl mx-auto">
          Gardens, history, and Ethiopian hospitality &mdash; all within
          reach in the heart of Addis Ababa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/booking" variant="primary">
            Reserve Your Stay
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
