import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { parseInquiry, validateInquiry, type InquiryInput } from "@/lib/inquiry";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
/** Humans take longer than this to fill in a form; scripts usually do not. */
const MIN_FILL_MS = 2500;
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

type Delivery = { channel: string; ok: boolean };

const kindLabels: Record<InquiryInput["kind"], string> = {
  admissions: "Program enquiry",
  corporate: "Corporate training enquiry",
  booking: "Booking request",
};

function fail(code: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, code, ...extra }, { status });
}

function clientIp(request: Request): string {
  // Prefer the address set by our own reverse proxy; the first X-Forwarded-For entry can be supplied by the client.
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") || forwarded || "unknown";
}

/** Browsers send Origin on POST; reject posts that come from another site. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function rows(inquiry: InquiryInput): [string, string][] {
  const all: [string, string][] = [
    ["Type", kindLabels[inquiry.kind]],
    ["Name", inquiry.fullName],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Organisation", inquiry.company],
    ["Role", inquiry.role],
    ["Learners", inquiry.teamSize],
    ["Program", inquiry.program],
    ["Place is for", inquiry.learner],
    ["Preferred start", inquiry.session],
    ["Message", inquiry.message],
    ["Sent from", inquiry.source],
  ];
  return all.filter(([, value]) => value);
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);

async function sendEmail(inquiry: InquiryInput): Promise<Delivery | null> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL;
  if (!apiKey || !to || !from) return null;

  const fields = rows(inquiry);
  const subject = `${kindLabels[inquiry.kind]}: ${inquiry.fullName}${inquiry.program ? ` (${inquiry.program})` : ""}`;
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">${escapeHtml(kindLabels[inquiry.kind])}</h2><table style="font-family:sans-serif;border-collapse:collapse">${fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()).filter(Boolean),
        reply_to: inquiry.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`[inquiry] Resend rejected the email (HTTP ${response.status})`);
    return { channel: "email", ok: response.ok };
  } catch (error) {
    console.error("[inquiry] Resend request failed:", error instanceof Error ? error.message : error);
    return { channel: "email", ok: false };
  }
}

async function sendWebhook(inquiry: InquiryInput): Promise<Delivery | null> {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return null;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEADS_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEADS_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({ ...inquiry, site: site.name, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`[inquiry] Webhook responded with HTTP ${response.status}`);
    return { channel: "webhook", ok: response.ok };
  } catch (error) {
    console.error("[inquiry] Webhook request failed:", error instanceof Error ? error.message : error);
    return { channel: "webhook", ok: false };
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("forbidden", 403);

  const limit = rateLimit(`inquiry:${clientIp(request)}`, RATE_LIMIT.limit, RATE_LIMIT.windowMs);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, code: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const bodyText = await request.text();
  if (bodyText.length > MAX_BODY_BYTES) return fail("too_large", 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(bodyText) as Record<string, unknown>;
  } catch {
    return fail("bad_request", 400);
  }

  // Spam traps: a hidden field people never see, and a form filled in impossibly fast.
  // Both get a plain rejection, so a real person who somehow trips one is not told it worked.
  const honeypot = typeof body.website === "string" && body.website.trim() !== "";
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot || elapsed < MIN_FILL_MS) return fail("rejected", 400);

  const inquiry = parseInquiry(body);
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0) return fail("invalid", 422, { errors });

  const deliveries = (await Promise.all([sendEmail(inquiry), sendWebhook(inquiry)])).filter(
    (delivery): delivery is Delivery => delivery !== null,
  );

  if (deliveries.length === 0) {
    console.warn("[inquiry] No delivery channel is configured. See .env.example. The enquiry was not stored.");
    return fail("not_configured", 503);
  }

  // Success means at least one channel really accepted the enquiry.
  if (!deliveries.some((delivery) => delivery.ok)) return fail("delivery_failed", 502);

  return NextResponse.json({ ok: true });
}
