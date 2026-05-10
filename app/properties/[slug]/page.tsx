import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, MessageCircle, Share2 } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { formatRupees, getProperty, properties, whatsappLink } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const property = getProperty(slug);
  return {
    title: property ? `${property.title} | Secure Nest Realty` : "Property"
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) {
    notFound();
  }

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${property.lng - 0.01}%2C${property.lat - 0.01}%2C${property.lng + 0.01}%2C${property.lat + 0.01}&layer=mapnik&marker=${property.lat}%2C${property.lng}`;

  return (
    <main className="container">
      <Link className="btn btn-outline" href="/properties"><ArrowLeft size={18} /> Back</Link>
      <div className="section-head" style={{ marginTop: 20 }}>
        <div>
          <p className="eyebrow" style={{ color: "#0f766e" }}>{property.locality}, {property.city}</p>
          <h1 className="page-title">{property.title}</h1>
          <p className="muted">{property.description}</p>
        </div>
        <div className="price">{formatRupees(property.price)}</div>
      </div>
      <div className="gallery">
        {property.images.map((image) => (
          <Image className="property-img" key={image} src={image} alt={property.title} width={900} height={675} />
        ))}
      </div>
      <div className="split" style={{ marginTop: 24 }}>
        <section>
          <div className="panel">
            <div className="panel-body">
              <div className="meta">
                <span className="pill">{property.type}</span>
                <span className="pill">{property.bhk}</span>
                <span className="pill">{property.areaSqft.toLocaleString("en-IN")} sqft</span>
                <span className="pill">{property.status}</span>
                {property.verified ? <span className="pill"><BadgeCheck size={14} /> Verified</span> : null}
              </div>
              <h2 className="compact-title">Highlights</h2>
              <div className="grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginTop: 14 }}>
                {property.highlights.map((highlight) => <div className="stat" key={highlight}>{highlight}</div>)}
              </div>
            </div>
          </div>
          <div className="panel" style={{ marginTop: 18 }}>
            <div className="panel-body">
              <h2 className="compact-title">Location</h2>
              <iframe className="map" src={mapUrl} title={`${property.title} map`} loading="lazy" />
            </div>
          </div>
          <div className="panel" style={{ marginTop: 18 }}>
            <div className="panel-body">
              <h2 className="compact-title">Video walkthrough</h2>
              {property.videoUrl.endsWith(".mp4") ? (
                <video className="map" src={property.videoUrl} title={`${property.title} video`} controls preload="metadata" />
              ) : (
                <iframe className="map" src={property.videoUrl} title={`${property.title} video`} allowFullScreen />
              )}
            </div>
          </div>
        </section>
        <aside>
          <div className="panel" style={{ marginBottom: 18 }}>
            <div className="panel-body">
              <div className="inline-actions">
                <a className="btn btn-primary" href={whatsappLink(property.title)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
                <button className="btn btn-outline" type="button"><Share2 size={18} /> Share</button>
              </div>
            </div>
          </div>
          <LeadForm property={property} />
        </aside>
      </div>
    </main>
  );
}
