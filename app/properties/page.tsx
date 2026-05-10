import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { properties } from "@/lib/data";

export default function PropertiesPage() {
  return (
    <main>
      <section className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" style={{ color: "#0f766e" }}>Discovery</p>
            <h1 className="page-title">Verified properties</h1>
            <p>Client-side filters are ready to be swapped for Supabase Postgres queries when live data is connected.</p>
          </div>
        </div>
      </section>
      <SearchFilters />
      <section className="container">
        {properties.length > 0 ? (
          <div className="grid">
            {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h2 className="compact-title">No live properties yet</h2>
            <p className="muted">The dummy property data has been removed. Add your real property rows in Supabase and store image URLs from Cloudinary, Supabase Storage, or local files under public/images/properties.</p>
          </div>
        )}
      </section>
    </main>
  );
}
