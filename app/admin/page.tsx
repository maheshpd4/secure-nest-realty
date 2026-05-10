import { BarChart3, CalendarCheck, Download, MessageCircle, Users } from "lucide-react";
import { leads } from "@/lib/data";

const statusCounts = leads.reduce<Record<string, number>>((acc, lead) => {
  acc[lead.status] = (acc[lead.status] || 0) + 1;
  return acc;
}, {});

export default function AdminPage() {
  return (
    <main className="container">
      <div className="section-head">
        <div>
          <p className="eyebrow" style={{ color: "#0f766e" }}>CRM</p>
          <h1 className="page-title">Lead dashboard</h1>
          <p>Supabase is the primary store; Google Sheets mirroring is handled by the lead API route.</p>
        </div>
        <button className="btn btn-primary" type="button"><Download size={18} /> Export CSV</button>
      </div>
      <section className="stats">
        <div className="stat"><Users color="#0f766e" /><strong>{leads.length}</strong><span className="muted">Total leads</span></div>
        <div className="stat"><BarChart3 color="#0f766e" /><strong>{statusCounts.New || 0}</strong><span className="muted">New</span></div>
        <div className="stat"><CalendarCheck color="#0f766e" /><strong>{statusCounts["Visit Scheduled"] || 0}</strong><span className="muted">Visits</span></div>
        <div className="stat"><MessageCircle color="#0f766e" /><strong>Free</strong><span className="muted">WhatsApp-first follow-up</span></div>
      </section>
      <section className="panel" style={{ marginTop: 24 }}>
        <div className="panel-body table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Property</th>
                <th>Intent</th>
                <th>Source</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.id}</td>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.property}</td>
                  <td>{lead.intent}</td>
                  <td>{lead.source}</td>
                  <td><span className="pill">{lead.status}</span></td>
                  <td>{lead.createdAt}</td>
                </tr>
              ))}
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={8}>No leads yet. Real enquiries will appear here after Supabase is connected.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
