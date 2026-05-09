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
    id: "p-001",
    title: "Bay View Residency",
    slug: "bay-view-residency",
    locality: "MVP Colony",
    city: "Visakhapatnam",
    price: 9200000,
    type: "Apartment",
    bhk: "3 BHK",
    areaSqft: 1640,
    status: "Ready",
    verified: true,
    featured: true,
    lat: 17.742,
    lng: 83.336,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    highlights: ["RERA-ready docs", "Sea-facing balcony", "5 min to beach road", "Covered parking"],
    description: "A verified ready-to-move apartment close to schools, hospitals, and the beach corridor."
  },
  {
    id: "p-002",
    title: "Green Harbor Villas",
    slug: "green-harbor-villas",
    locality: "Madhurawada",
    city: "Visakhapatnam",
    price: 14800000,
    type: "Villa",
    bhk: "4 BHK",
    areaSqft: 2450,
    status: "Under Construction",
    verified: true,
    featured: true,
    lat: 17.823,
    lng: 83.355,
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80"
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    highlights: ["Gated community", "Legal review pending final EC", "Clubhouse", "EV-ready parking"],
    description: "A low-density villa project for families who need larger homes near the IT and education belt."
  },
  {
    id: "p-003",
    title: "Anakapalle Growth Plot",
    slug: "anakapalle-growth-plot",
    locality: "Anakapalle",
    city: "Visakhapatnam",
    price: 3600000,
    type: "Plot",
    bhk: "Plot",
    areaSqft: 1800,
    status: "Resale",
    verified: true,
    featured: false,
    lat: 17.691,
    lng: 83.003,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80"
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    highlights: ["Clear title chain", "40 ft road access", "Fast-growing corridor", "Boundary marked"],
    description: "A verified residential plot positioned for long-term growth near the expanding industrial corridor."
  }
];

export const leads: Lead[] = [
  {
    id: "L-1001",
    name: "Asha R",
    phone: "+91 98490 11223",
    property: "Bay View Residency",
    intent: "Site Visit",
    source: "Website",
    status: "Visit Scheduled",
    createdAt: "2026-05-08"
  },
  {
    id: "L-1002",
    name: "Kiran P",
    phone: "+91 97031 44556",
    property: "Green Harbor Villas",
    intent: "Brochure",
    source: "WhatsApp",
    status: "Contacted",
    createdAt: "2026-05-09"
  },
  {
    id: "L-1003",
    name: "Meena S",
    phone: "+91 89192 77881",
    property: "Anakapalle Growth Plot",
    intent: "Callback",
    source: "Referral: SN102",
    status: "New",
    createdAt: "2026-05-10"
  }
];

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
