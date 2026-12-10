import { NextResponse } from "next/server";
import { site } from "@/site.config";

/**
 * Receives interest-list, nomination and newsletter sign-ups and emails them to the program inbox.
 * Uses Resend's HTTP API when RESEND_API_KEY and RESEND_FROM are set in Vercel.
 * Until then it returns 503 and the form tells the visitor to email us directly.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const email = String(body.email ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.INTEREST_TO ?? site.email;
  if (!key || !from) {
    return NextResponse.json({ error: "Form delivery is not configured" }, { status: 503 });
  }

  const kind = String(body.kind ?? "interest");
  const lines = Object.entries(body)
    .filter(([k]) => k !== "kind")
    .map(([k, v]) => `${k}: ${String(v).slice(0, 500)}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `LEADButte website: new ${kind} sign-up`,
      text: lines
    })
  });

  if (!res.ok) return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
