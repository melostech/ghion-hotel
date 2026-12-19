import Hero from "@/components/Hero";
import BookingWidget from "@/components/BookingWidget";
import Welcome from "@/components/Welcome";
import RoomHighlights from "@/components/RoomHighlights";
import Amenities from "@/components/Amenities";
import GalleryPreview from "@/components/GalleryPreview";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <BookingWidget />
      <Welcome />
      <RoomHighlights />
      <Amenities />
      <GalleryPreview />
      <CallToAction />
    </>
  );
}
