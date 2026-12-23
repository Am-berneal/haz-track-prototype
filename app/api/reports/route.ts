import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { HazardCategory } from "@/lib/types";

export async function GET() {
  return NextResponse.json(db.getReports());
}

interface NewReportBody {
  category: HazardCategory;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  photoUrl: string;
  agencyId: string;
  reporterId?: string;
}

export async function POST(req: NextRequest) {
  let body: NewReportBody;
  try {
    body = (await req.json()) as NewReportBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.description?.trim()) {
    return NextResponse.json({ error: "Describe the hazard." }, { status: 400 });
  }
  if (!body.locationLabel?.trim()) {
    return NextResponse.json({ error: "Add a location label." }, { status: 400 });
  }
  if (!body.photoUrl) {
    return NextResponse.json({ error: "Attach a photo of the hazard." }, { status: 400 });
  }
  if (!body.agencyId) {
    return NextResponse.json({ error: "Missing agencyId." }, { status: 400 });
  }

  try {
    const report = db.submitNewReport(body);
    return NextResponse.json(report, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
