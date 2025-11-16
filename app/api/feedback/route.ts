import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const timestamp = new Date().toISOString();

    console.info("Feedback received", { timestamp, ...payload });

    return NextResponse.json({ ok: true, receivedAt: timestamp });
  } catch (error) {
    console.error("Feedback submission failed", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
