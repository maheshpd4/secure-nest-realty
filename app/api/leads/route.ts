import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type LeadPayload = {
  name?: string;
  phone?: string;
  intent?: string;
  property?: string;
  referrer_code?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadPayload;

  if (!payload.name || !payload.phone) {
    return NextResponse.json({ error: "Name and phone are required." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey) {
    const supabase = createClient(supabaseUrl, serviceKey);
    await supabase.from("leads").insert({
      name: payload.name,
      phone: payload.phone,
      intent: payload.intent || "Callback",
      property_title: payload.property || "General enquiry",
      referrer_code: payload.referrer_code || null,
      source: "Website",
      status: "New"
    });
  }

  const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (sheetsWebhook) {
    await fetch(sheetsWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }

  return NextResponse.json({ ok: true });
}
