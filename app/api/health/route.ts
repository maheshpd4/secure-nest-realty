import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "secure-nest-realty",
    timestamp: new Date().toISOString()
  });
}
