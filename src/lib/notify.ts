import "server-only";
import { Resend } from "resend";

export interface InquiryNotification {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Send a notification email via Resend when fully configured.
 * Returns true only when the email was accepted by Resend.
 * Never throws — a failed notification must not lose a saved inquiry.
 */
export async function sendInquiryNotification(
  inquiry: InquiryNotification,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return false;

  try {
    const resend = new Resend(apiKey);
    const rows: Array<[string, string]> = [
      ["Name", inquiry.name],
      ["Email", inquiry.email],
      ["Company", inquiry.company ?? "—"],
      ["Service", inquiry.service],
      ["Budget", inquiry.budget],
      ["Timeline", inquiry.timeline],
      ["Inquiry ID", inquiry.id],
    ];
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: inquiry.email,
      subject: `New ZENVAYR project inquiry — ${inquiry.service}`,
      text: [
        ...rows.map(([k, v]) => `${k}: ${v}`),
        "",
        "Project description:",
        inquiry.description,
      ].join("\n"),
      html: `<h2>New project inquiry</h2><table>${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 12px 4px 0"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table><h3>Project description</h3><p>${escapeHtml(
        inquiry.description,
      ).replaceAll("\n", "<br>")}</p>`,
    });
    if (error) {
      console.error("Resend notification failed:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend notification failed:", err);
    return false;
  }
}
