import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { NearMissManeuver, NearMissVehicleType } from "@/lib/types";

export async function GET() {
  return NextResponse.json(db.getNearMisses());
}

interface NewNearMissBody {
  maneuver: NearMissManeuver;
  otherDescription?: string;
  vehicleType?: NearMissVehicleType;
  lat: number;
  lng: number;
  locationLabel: string;
  reporterId?: string;
}

export async function POST(req: NextRequest) {
  let body: NewNearMissBody;
  try {
    body = (await req.json()) as NewNearMissBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.maneuver) {
    return NextResponse.json({ error: "Select what happened." }, { status: 400 });
  }
  if (!body.locationLabel?.trim()) {
    return NextResponse.json({ error: "Add a location label." }, { status: 400 });
  }

  try {
    const nearMiss = db.submitNearMiss(body);
    return NextResponse.json(nearMiss, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
