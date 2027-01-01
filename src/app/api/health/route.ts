import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    status: "ok",
    databaseConfigured: isDatabaseConfigured(),
    emailConfigured: Boolean(
      process.env.RESEND_API_KEY &&
        process.env.CONTACT_TO_EMAIL &&
        process.env.CONTACT_FROM_EMAIL,
    ),
  });
}
