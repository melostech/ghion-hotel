export type RoomCategory = {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  heroImage: string;
  gallery: string[];
  roomTypes: string[];
  features: string[];
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    slug: "imperial-block",
    name: "Imperial Block",
    tagline: "The hotel's original wing",
    description: [
      "The Imperial Block is Ghion Hotel's original wing \u2014 the closest rooms to the main lobby, restaurant, and gardens, in the part of the property with the deepest history.",
      "Rooms here favour classic comfort over modern minimalism, with garden-facing windows and an unhurried pace to match the grounds outside.",
    ],
    heroImage: "/images/rooms/room-interior.jpg",
    gallery: ["/images/rooms/room-interior.jpg", "/images/rooms/lobby.jpg"],
    roomTypes: [
      "Standard Queen Size Bed",
      "Twin Bed Room",
      "Junior Suite Room",
    ],
    features: [
      "En-suite bathroom",
      "Garden-facing rooms available",
      "Daily housekeeping",
      "Complimentary Wi-Fi",
      "Steps from the restaurant and lobby",
    ],
  },
  {
    slug: "bungalow",
    name: "Bungalow Rooms",
    tagline: "Traditional round-house living, among the gardens",
    description: [
      "Set apart from the main hotel building, the Bungalow rooms occupy Ghion's traditional round-house style structures, tucked into the grounds for a quieter stay.",
      "Well suited to families or guests wanting more privacy without leaving the gardens behind.",
    ],
    heroImage: "/images/rooms/bungalow-1.jpg",
    gallery: ["/images/rooms/bungalow-1.jpg", "/images/rooms/bungalow-2.jpg"],
    roomTypes: ["Family Suite Room", "Family Standard Room"],
    features: [
      "Standalone garden-facing structure",
      "Family-friendly layouts",
      "En-suite bathroom",
      "Complimentary Wi-Fi",
      "Quiet, low-traffic setting",
    ],
  },
  {
    slug: "demera-villa-apartments",
    name: "Demera Villa Apartments",
    tagline: "Apartment-style suites for longer stays",
    description: [
      "The Demera Villa Apartments offer more space than a standard hotel room, suited to longer stays, families, or guests who simply want extra room to settle in.",
      "Located within easy reach of the hotel's gardens and main facilities.",
    ],
    heroImage: "/images/rooms/bungalow-2.jpg",
    gallery: ["/images/rooms/bungalow-2.jpg", "/images/garden/garden-path.jpg"],
    roomTypes: ["Standard Room, Medium Size (Ground & First Floor)"],
    features: [
      "Apartment-style layout",
      "Suited to extended stays",
      "En-suite bathroom",
      "Complimentary Wi-Fi",
      "Garden access",
    ],
  },
  {
    slug: "new-wing",
    name: "New Wing",
    tagline: "The hotel's more recently renovated rooms",
    description: [
      "The New Wing combines Ghion's grounds and history with the hotel's more recently updated rooms \u2014 a straightforward choice for guests who want modern comfort without sacrificing the setting.",
    ],
    heroImage: "/images/rooms/lobby.jpg",
    gallery: ["/images/rooms/lobby.jpg", "/images/rooms/room-interior.jpg"],
    roomTypes: ["Standard Room, King Size Bed", "Twin Room"],
    features: [
      "Recently renovated interiors",
      "En-suite bathroom",
      "Daily housekeeping",
      "Complimentary Wi-Fi",
      "Close to hotel parking",
    ],
  },
  {
    slug: "revera-villa-apartments",
    name: "Revera Villa Apartments",
    tagline: "Ground and first-floor family apartments",
    description: [
      "Revera Villa Apartments offer family-oriented apartment living across ground and first-floor units, a short walk from the hotel's pool and gardens.",
    ],
    heroImage: "/images/rooms/bungalow-1.jpg",
    gallery: ["/images/rooms/bungalow-1.jpg", "/images/garden/indoor-pool.jpg"],
    roomTypes: [
      "Rivera Family Apartment (Ground Floor)",
      "Rivera Family Standard Room (First Floor)",
    ],
    features: [
      "Family apartment layout",
      "Ground and first-floor options",
      "En-suite bathroom",
      "Complimentary Wi-Fi",
      "Close to the pool",
    ],
  },
];

export function getRoomCategory(slug: string) {
  return ROOM_CATEGORIES.find((r) => r.slug === slug);
}
