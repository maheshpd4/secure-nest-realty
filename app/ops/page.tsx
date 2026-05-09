import { Cloud, DatabaseBackup, Mail, MapPinned, ShieldCheck, Workflow } from "lucide-react";

const stack = [
  { icon: Cloud, title: "Hosting", text: "Vercel Hobby for Next.js integration, Cloudflare Pages if bandwidth dominates." },
  { icon: DatabaseBackup, title: "Supabase Free", text: "Postgres, Auth, Storage, RLS, and signed document URLs under free limits." },
  { icon: MapPinned, title: "OpenStreetMap", text: "OSM iframe now; Leaflet or MapLibre can replace it for richer map controls." },
  { icon: Mail, title: "Email", text: "Resend free tier for transactional email; Gmail Apps Script for low-volume staff alerts." },
  { icon: ShieldCheck, title: "Captcha", text: "Cloudflare Turnstile is free and avoids reCAPTCHA Enterprise spend." },
  { icon: Workflow, title: "Cron", text: "GitHub Actions keeps Supabase warm and runs nightly pg_dump backups." }
];

export default function OpsPage() {
  return (
    <main className="container">
      <div className="section-head">
        <div>
          <p className="eyebrow" style={{ color: "#0f766e" }}>Freeware operations</p>
          <h1 className="page-title">₹0/month stack</h1>
          <p>The implementation follows the freeware PRD: no paid SMS, no Google Maps billing, no Zapier, and no recurring software subscriptions.</p>
        </div>
      </div>
      <div className="grid">
        {stack.map(({ icon: Icon, title, text }) => (
          <article className="card" key={title}>
            <div className="card-body">
              <Icon color="#0f766e" />
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
