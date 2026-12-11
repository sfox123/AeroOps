import { site } from "@/content/site";
import { serviceLabel, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

/**
 * Enquiry workflow (brief 17.2), serverless:
 * 1. server-side validation  2. honeypot + Cloudflare Turnstile (if configured)
 * 3. optional storage via ENQUIRY_WEBHOOK_URL (e.g. Google Sheets / Airtable / CRM)
 * 4. notification to ENQUIRY_TO_EMAIL with reply-to = enquirer
 * 5. auto-reply to the enquirer
 * Email is sent through Resend's HTTP API (RESEND_API_KEY). See README.
 */

const RESPONSE_TIME = site.contact.responseTime.includes("[") ? "" : site.contact.responseTime;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  // Best effort only: serverless instances do not share memory.
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { success?: boolean };
  return !!json.success;
}

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Email failed: ${res.status} ${await res.text()}`);
}

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim().slice(0, 200);

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  let input: EnquiryInput;
  try {
    input = (await request.json()) as EnquiryInput;
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success, send nothing.
  if (input.website) return Response.json({ ok: true });
  if (rateLimited(ip)) {
    return Response.json({ ok: false, message: "Too many enquiries from this connection. Please try again later." }, { status: 429 });
  }

  const errors = validateEnquiry({
    ...input,
    name: String(input.name ?? ""),
    organisation: String(input.organisation ?? ""),
    email: String(input.email ?? ""),
    telephone: String(input.telephone ?? ""),
    country: String(input.country ?? ""),
    service: String(input.service ?? ""),
    description: String(input.description ?? ""),
    contactMethod: String(input.contactMethod ?? ""),
    privacy: !!input.privacy,
  });
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors, message: "Please correct the highlighted fields." }, { status: 422 });
  }

  if (!(await verifyTurnstile(input.turnstileToken, ip))) {
    return Response.json({ ok: false, message: "The spam check failed. Please try again." }, { status: 400 });
  }

  const service = serviceLabel(input.service);
  const subject = `New enquiry: ${service} – ${clean(input.organisation)} (${clean(input.country)})`;
  const record = {
    receivedAt: new Date().toISOString(),
    name: clean(input.name),
    organisation: clean(input.organisation),
    email: clean(input.email),
    telephone: clean(input.telephone),
    country: clean(input.country),
    service,
    contactMethod: clean(input.contactMethod),
    description: input.description.trim().slice(0, 2000),
  };

  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const configured = !!(process.env.RESEND_API_KEY && to && from);

  // Storage first, so an email failure does not lose the enquiry.
  let stored = false;
  if (process.env.ENQUIRY_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      stored = r.ok;
    } catch (e) {
      console.error("[enquiry] webhook failed", e);
    }
  }

  if (!configured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] email not configured; enquiry received:", record);
      return Response.json({ ok: true, dev: true });
    }
    if (stored) return Response.json({ ok: true });
    console.error("[enquiry] RESEND_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL not set");
    return Response.json(
      { ok: false, message: "Our enquiry form is not available just now. Please contact us by email, telephone or WhatsApp." },
      { status: 503 },
    );
  }

  const lines = [
    `Name: ${record.name}`,
    `Organisation: ${record.organisation}`,
    `Email: ${record.email}`,
    `Telephone: ${record.telephone || "-"}`,
    `Country: ${record.country}`,
    `Required service: ${service}`,
    `Preferred contact: ${record.contactMethod}`,
    "",
    record.description,
  ].join("\n");

  try {
    await sendEmail({ from, to, reply_to: record.email, subject, text: lines });
  } catch (e) {
    console.error("[enquiry] notification failed", e);
    if (!stored) {
      return Response.json(
        { ok: false, message: "Sorry, your enquiry could not be sent. Please contact us by email, telephone or WhatsApp." },
        { status: 502 },
      );
    }
  }

  try {
    await sendEmail({
      from,
      to: record.email,
      reply_to: to,
      subject: "We have received your enquiry – AeroOps Solutions",
      text: `Dear ${record.name},\n\nThank you. Your enquiry has been received and we will be in touch${RESPONSE_TIME ? ` within ${RESPONSE_TIME}` : " shortly"}.\n\nPlease do not send confidential operational documents by email. If needed, we will arrange a secure method of exchange and can sign a non-disclosure agreement first.\n\nAeroOps Solutions\n${site.tagline}\n\nAeroOps Solutions is an independent consultancy. Regulatory approval decisions rest with the relevant civil aviation authority.`,
    });
  } catch (e) {
    console.error("[enquiry] auto-reply failed", e);
  }

  return Response.json({ ok: true });
}
