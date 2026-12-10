import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/validation";

// Forwards validated enquiries to ENQUIRY_WEBHOOK_URL (Google Apps Script, Zapier, Make, n8n, CRM...).
// It never reports success unless the webhook accepted the enquiry.

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Simple honeypot: bots fill hidden "company" fields.
  if (body.company) return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not configured; enquiry was NOT delivered.");
    return NextResponse.json(
      { ok: false, message: "Online enquiries are temporarily unavailable." },
      { status: 503 }
    );
  }

  const payload = {
    ...data,
    page: String(body.page || "").slice(0, 300),
    submittedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") || "",
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    // Some webhooks (e.g. Google Apps Script) always answer 200; trust an explicit {"ok": false} in the body.
    const text = await res.text();
    let reply = null;
    try {
      reply = JSON.parse(text);
    } catch {}
    if (reply && reply.ok === false) throw new Error(`Webhook rejected the enquiry: ${reply.error || "unknown error"}`);
  } catch (err) {
    console.error("[enquiry] delivery failed:", err.message);
    return NextResponse.json({ ok: false, message: "We could not send your enquiry right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
