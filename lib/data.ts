export type Property = {
  id: string;
  title: string;
  slug: string;
  locality: string;
  city: string;
  price: number;
  type: "Apartment" | "Villa" | "Plot";
  bhk: string;
  areaSqft: number;
  status: "Ready" | "Under Construction" | "Resale";
  verified: boolean;
  featured: boolean;
  lat: number;
  lng: number;
  images: string[];
  videoUrl: string;
  highlights: string[];
  description: string;
};

export type Lead = {
  id: string;
  name: string;
  phone: string;
  property: string;
  intent: "Callback" | "Brochure" | "Site Visit" | "WhatsApp";
  source: string;
  status: "New" | "Contacted" | "Visit Scheduled" | "Won";
  createdAt: string;
};

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

export const properties: Property[] = [
  {
    id: "p-bhogapuram-001",
    title: "Near Bhogapuram 1.2 Acre Land",
    slug: "near-bhogapuram-1-2-acre-land",
    locality: "Near Bhogapuram",
    city: "Vizianagaram",
    price: 0,
    type: "Plot",
    bhk: "Land",
    areaSqft: 52272,
    status: "Resale",
    verified: false,
    featured: true,
    lat: 18.03,
    lng: 83.5,
    images: [
      "/images/properties/property-slug-01.jpeg",
      "/images/properties/property-slug-02.jpeg",
      "/images/properties/property-slug-03.jpeg",
      "/images/properties/property-slug-04.jpeg",
      "/images/properties/property-slug-05.jpeg"
    ],
    videoUrl: "/videos/property-slug.mp4",
    highlights: [
      "1.2 acre land parcel",
      "Road-side access visible in seller photos",
      "Compound boundary visible in seller photos",
      "Near Bhogapuram growth corridor",
      "Seller-provided video walkthrough"
    ],
    description: "A seller-submitted 1.2 acre land parcel near Bhogapuram with road-side visibility, compound boundary photos, and a video walkthrough. Admin verification and final legal checks should be completed before marking the listing as verified."
  }
];

export const leads: Lead[] = [];

export function formatRupees(value: number) {
  if (value <= 0) {
    return "Price on request";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function getProperty(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function whatsappLink(propertyTitle?: string) {
  const message = propertyTitle
    ? `Hi Secure Nest Realty, I want to know more about ${propertyTitle}.`
    : "Hi Secure Nest Realty, I want help finding a verified property.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
