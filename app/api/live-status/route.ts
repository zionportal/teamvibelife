import { NextResponse } from "next/server";
import { getLiveStatus } from "@/lib/live-status";

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await getLiveStatus();

  return NextResponse.json(status, {
    headers: {
      "Cache-Control": "no-store, max-age=0"
    }
  });
}
