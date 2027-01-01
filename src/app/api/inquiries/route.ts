import { NextResponse } from "next/server";
import { inquirySchema, fieldErrorsFromZod } from "@/lib/inquiry";
import { getPrisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendInquiryNotification } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_384;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  // Same-site + JSON only (mirrors the original source endpoint's guards).
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }

  const { allowed, retryAfterSeconds } = checkRateLimit(clientKey(request));
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many inquiries. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = inquirySchema.safeParse(json);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: fieldErrorsFromZod(result.error),
      },
      { status: 422 },
    );
  }

  const { website, ...inquiry } = result.data;

  // Honeypot filled = almost certainly a bot. Pretend nothing happened,
  // but save nothing and report no success to the real form state machine
  // (the hidden field is empty for genuine visitors).
  if (website) {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Our inquiry system is not configured yet, so your message could not be saved. Please try again later.",
      },
      { status: 503 },
    );
  }

  let saved;
  try {
    saved = await getPrisma().inquiry.create({
      data: {
        name: inquiry.name,
        email: inquiry.email,
        company: inquiry.company ?? null,
        service: inquiry.service,
        budget: inquiry.budget,
        timeline: inquiry.timeline,
        description: inquiry.description,
      },
      select: { id: true },
    });
  } catch (err) {
    console.error("Failed to save inquiry:", err);
    return NextResponse.json(
      { error: "We couldn't save your inquiry. Please try again." },
      { status: 500 },
    );
  }

  // Success is only reported after the inquiry is actually saved.
  // Email notification is best-effort and never loses the saved inquiry.
  const notified = await sendInquiryNotification({ id: saved.id, ...inquiry });
  if (notified) {
    try {
      await getPrisma().inquiry.update({
        where: { id: saved.id },
        data: { notifiedAt: new Date() },
      });
    } catch (err) {
      console.error("Failed to mark inquiry as notified:", err);
    }
  }

  return NextResponse.json({ received: true, id: saved.id }, { status: 201 });
}
