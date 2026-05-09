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
        <div className="grid">
          {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
        </div>
      </section>
    </main>
  );
}
