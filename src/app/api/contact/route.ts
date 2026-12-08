import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company_website?: unknown; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 200, subject: 160, message: 5000 };

// Best-effort, per-instance rate limit (serverless instances do not share memory).
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill hidden fields: pretend success, send nothing.
  if (str(body.company_website)) return NextResponse.json({ ok: true });

  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject) || "New message from your portfolio";
  const message = str(body.message);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";
  if (subject.length > LIMITS.subject) errors.subject = "Subject is too long.";
  if (message.length < 10) errors.message = "Please write a message of at least 10 characters.";
  else if (message.length > LIMITS.message) errors.message = "Message is too long.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const ip = request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later or email directly." }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Be honest: no email service configured means the message cannot be delivered.
    return NextResponse.json(
      { ok: false, error: "The contact form is not configured yet. Please send an email directly instead.", code: "not_configured" },
      { status: 503 },
    );
  }

  const html = `
    <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0b1220">
      <h2 style="margin:0 0 12px">New portfolio enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}<br/><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p style="white-space:pre-wrap;border-left:3px solid #2b5cff;padding-left:12px">${escapeHtml(message)}</p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });
    if (!res.ok) {
      console.error("Contact email failed", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "Your message could not be sent. Please try again or email directly." }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact email error", err);
    return NextResponse.json({ ok: false, error: "Your message could not be sent. Please try again or email directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
