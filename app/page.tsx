import Link from "next/link";
import { ArrowRight, BadgeCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { properties, whatsappLink } from "@/lib/data";

export default function HomePage() {
  const featured = properties.filter((property) => property.featured);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Verified Vizag homes, freeware MVP</p>
          <h1>Secure Nest Realty</h1>
          <p>Find verified apartments, villas, and plots with clear documents, WhatsApp-first enquiry, and human-assisted site visits.</p>
          <div className="actions">
            <Link className="btn btn-ghost" href="/properties">Browse properties <ArrowRight size={18} /></Link>
            <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
          </div>
        </div>
      </section>
      <SearchFilters />
      <main className="container">
        <div className="section-head">
          <div>
            <h2>Featured properties</h2>
            <p>Your real listings will appear here after you add property records and photo URLs.</p>
          </div>
          <Link className="btn btn-outline" href="/properties">All listings</Link>
        </div>
        {featured.length > 0 ? (
          <div className="grid">
            {featured.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No properties published yet</h3>
            <p className="muted">Upload your property photos to Cloudinary or Supabase Storage, then add the listing rows in Supabase. For local testing, place photos in <strong>public/images/properties</strong>.</p>
          </div>
        )}
        <section className="stats" style={{ marginTop: 34 }}>
          <div className="stat"><ShieldCheck color="#0f766e" /><strong>Ready</strong><span className="muted">Verification workflow prepared</span></div>
          <div className="stat"><MessageCircle color="#0f766e" /><strong>Rs 0</strong><span className="muted">WhatsApp click-to-chat communication cost</span></div>
          <div className="stat"><BadgeCheck color="#0f766e" /><strong>13</strong><span className="muted">Supabase-ready database entities</span></div>
          <div className="stat"><ArrowRight color="#0f766e" /><strong>10x</strong><span className="muted">PRD traffic headroom before paid tiers</span></div>
        </section>
      </main>
    </>
  );
}
