import type { Metadata } from "next";
import Link from "next/link";
import { Building2 } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Secure Nest Realty",
  description: "Verified property discovery and lead management for Vizag, built on a zero-cost freeware stack."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <nav className="nav">
            <Link className="brand" href="/">
              <span className="brand-mark"><Building2 size={22} /></span>
              Secure Nest Realty
            </Link>
            <div className="nav-links">
              <Link href="/properties">Properties</Link>
              <Link href="/seller">Seller</Link>
              <Link href="/admin">CRM</Link>
              <Link href="/ops">Freeware Ops</Link>
            </div>
          </nav>
          {children}
          <footer className="footer">
            Built for zero recurring software spend: Supabase Free, Vercel/Cloudflare Pages, OpenStreetMap, WhatsApp click-to-chat, Google Sheets, and GitHub Actions.
          </footer>
        </div>
      </body>
    </html>
  );
}
