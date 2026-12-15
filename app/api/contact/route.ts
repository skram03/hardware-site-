import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || phone.replace(/\D/g, "").length < 7 || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, valid phone, and item details are required." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Trade inquiry received.",
  });
}
