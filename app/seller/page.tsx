import { FileCheck2, Upload, UserPlus } from "lucide-react";

export default function SellerPage() {
  return (
    <main className="container">
      <div className="section-head">
        <div>
          <p className="eyebrow" style={{ color: "#0f766e" }}>Seller onboarding</p>
          <h1 className="page-title">List a verified property</h1>
          <p>Document upload limits are intentionally strict to stay inside Supabase Storage free quota.</p>
        </div>
      </div>
      <div className="split">
        <form className="panel">
          <div className="panel-body">
            <div className="field">
              <label htmlFor="sellerName">Seller name</label>
              <input id="sellerName" required placeholder="Owner or builder name" />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" required placeholder="+91" />
            </div>
            <div className="field">
              <label htmlFor="propertyType">Property type</label>
              <select id="propertyType" defaultValue="Apartment">
                <option>Apartment</option>
                <option>Villa</option>
                <option>Plot</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="notes">Property notes</label>
              <textarea id="notes" rows={5} placeholder="Location, size, price expectation, possession status" />
            </div>
            <button className="btn btn-primary" type="submit"><UserPlus size={18} /> Submit for verification</button>
          </div>
        </form>
        <aside className="panel">
          <div className="panel-body">
            <h2 className="compact-title">Verification checklist</h2>
            <div className="stat" style={{ marginTop: 14 }}><Upload color="#0f766e" /> Upload cap: 10 files / 20MB per seller</div>
            <div className="stat" style={{ marginTop: 12 }}><FileCheck2 color="#0f766e" /> Legal partner review through signed Supabase URLs</div>
            <div className="stat" style={{ marginTop: 12 }}>Accepted docs: sale deed, EC, tax receipt, layout approval, RERA certificate where applicable.</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
