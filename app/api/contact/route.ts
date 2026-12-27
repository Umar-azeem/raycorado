import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";

// Contact form handler.
// Sends each submission by email through Resend (https://resend.com).
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY     your Resend API key
//   CONTACT_TO_EMAIL   where leads go (defaults to rcorado@westcapitallending.com)
//   CONTACT_FROM_EMAIL a sender on a domain verified in Resend,
//                      e.g. "One Nine Homes <leads@raycorado.com>"
// Until RESEND_API_KEY is set the route returns 503 and the form falls back
// to opening the visitor's email app with the message filled in.

type Payload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  intent?: string;
  message?: string;
  smsConsent?: boolean;
  company_website?: string;
};

const clean = (v: unknown, max = 2000) =>
  String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; pretend success.
  if (clean(body.company_website)) {
    return NextResponse.json({ ok: true });
  }

  const data = {
    firstName: clean(body.firstName, 100),
    lastName: clean(body.lastName, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    intent: clean(body.intent, 100),
    message: clean(body.message, 5000),
    smsConsent: body.smsConsent === true,
  };

  const problem = validateContact(data);
  if (problem) {
    return NextResponse.json({ error: problem }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; submission not delivered.");
    return NextResponse.json({ error: "Email service not configured" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "rcorado@westcapitallending.com";
  const from = process.env.CONTACT_FROM_EMAIL || "One Nine Homes <onboarding@resend.dev>";

  const lines: [string, string][] = [
    ["Name", `${data.firstName} ${data.lastName}`],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Exploring", data.intent],
    ["SMS consent", data.smsConsent ? "Yes – agreed to SMS" : "No"],
    ["Message", data.message],
  ];
  const text = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6">${lines
    .map(
      ([k, v]) =>
        `<tr><td valign="top"><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>`;

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New website inquiry: ${data.firstName} ${data.lastName} (${data.intent})`,
        text,
        html,
      }),
    });
  } catch (err) {
    console.error("[contact] could not reach Resend", err);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
