import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

type ActionBody =
  | { action: "assign" }
  | { action: "submitFix"; fixPhotoUrl: string; note?: string }
  | { action: "close" }
  | { action: "reopen"; reason: string };

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  let body: ActionBody;
  try {
    body = (await req.json()) as ActionBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    switch (body.action) {
      case "assign":
        return NextResponse.json(db.doAssign(id));
      case "submitFix":
        return NextResponse.json(db.doSubmitFix(id, body.fixPhotoUrl, body.note));
      case "close":
        return NextResponse.json(db.doClose(id));
      case "reopen":
        return NextResponse.json(db.doReopen(id, body.reason));
      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
