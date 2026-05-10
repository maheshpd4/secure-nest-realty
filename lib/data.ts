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

export const properties: Property[] = [];

export const leads: Lead[] = [];

export function formatRupees(value: number) {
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
