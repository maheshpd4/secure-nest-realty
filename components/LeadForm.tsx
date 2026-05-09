"use client";

import { useState } from "react";
import { CalendarCheck, Download, PhoneCall } from "lucide-react";
import type { Property } from "@/lib/data";

type Props = {
  property?: Property;
};

export function LeadForm({ property }: Props) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="panel"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="panel-body">
        <h2 className="compact-title">Enquire</h2>
        <p className="muted">Lead capture is wired for Supabase and Google Sheets mirroring in the API stub.</p>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" required placeholder="+91" />
        </div>
        <div className="field">
          <label htmlFor="intent">Request</label>
          <select id="intent" name="intent" defaultValue="Callback">
            <option>Callback</option>
            <option>Brochure</option>
            <option>Site Visit</option>
          </select>
        </div>
        <input type="hidden" name="property" value={property?.title || "General enquiry"} />
        <div className="inline-actions" style={{ marginTop: 14 }}>
          <button className="btn btn-primary" type="submit"><PhoneCall size={18} /> Request callback</button>
          <button className="btn btn-outline" type="button"><Download size={18} /> Brochure</button>
          <button className="btn btn-outline" type="button"><CalendarCheck size={18} /> Visit</button>
        </div>
        {submitted ? <p className="muted">Lead captured locally. Connect Supabase env vars to persist it.</p> : null}
      </div>
    </form>
  );
}
