import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import type { Property } from "@/lib/data";
import { formatRupees } from "@/lib/data";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="card">
      <Image className="property-img" src={property.images[0]} alt={property.title} width={720} height={540} />
      <div className="card-body">
        <div className="inline-actions" style={{ justifyContent: "space-between" }}>
          <span className="pill">{property.type}</span>
          {property.verified ? <span className="pill"><BadgeCheck size={14} /> Verified</span> : null}
        </div>
        <h3>{property.title}</h3>
        <p className="muted"><MapPin size={15} /> {property.locality}, {property.city}</p>
        <div className="price">{formatRupees(property.price)}</div>
        <div className="meta">
          <span>{property.bhk}</span>
          <span>{property.areaSqft.toLocaleString("en-IN")} sqft</span>
          <span>{property.status}</span>
        </div>
        <Link className="btn btn-primary" href={`/properties/${property.slug}`}>View property</Link>
      </div>
    </article>
  );
}
