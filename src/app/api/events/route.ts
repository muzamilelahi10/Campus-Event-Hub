import { NextResponse } from "next/server";
import events from "@/data/events.json";

export async function GET() {
  return NextResponse.json({
    count: events.length,
    siteName: process.env.CAMPUS_EVENT_SITE_NAME ?? "Campus Event Hub",
    events,
  });
}
