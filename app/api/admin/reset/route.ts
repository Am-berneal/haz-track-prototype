import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// Deliberately narrow: wipes BOTH tables back to the fixture seed data
// (lib/fixtures.ts). Exposed from the Settings page as "Reset demo data" --
// useful for a hackathon demo/judge walkthrough, not a real admin endpoint
// (no auth gate exists in this prototype at all; see README "Untested
// Surface Area" for why that's a named limitation, not an oversight).
export async function POST() {
  db.resetToSeed();
  return NextResponse.json({ ok: true });
}
