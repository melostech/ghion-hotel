import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import BookContact from "@/components/BookContact";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <Hero />
      <AboutUs />
      <Services />
      <BookContact />
    </div>
  );
}
