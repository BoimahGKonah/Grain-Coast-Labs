import "server-only";
import { contactTypes } from "@/data/contact-options";
import { industries } from "@/data/industries";
import type { ContactInput } from "./validation";

/**
 * Optional email notification for new contact messages, sent through the
 * Resend HTTP API (no extra package needed). Only runs when RESEND_API_KEY,
 * NOTIFY_EMAIL_TO and NOTIFY_EMAIL_FROM are all set; see .env.example.
 * Failures are logged without any message content and never block saving.
 */
export async function notifyNewContact(message: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;
  if (!apiKey || !to || !from) return;

  const typeLabel = contactTypes.find((t) => t.value === message.type)?.label ?? message.type;
  const sectorName = industries.find((i) => i.id === message.sector)?.name;

  const text = [
    `New message from the Grain Coast Labs website`,
    ``,
    `Name: ${message.fullName}`,
    `Email: ${message.email}`,
    message.organization ? `Organization: ${message.organization}` : null,
    message.phone ? `Phone: ${message.phone}` : null,
    `About: ${typeLabel}`,
    sectorName ? `Sector: ${sectorName}` : null,
    ``,
    message.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: message.email,
        subject: `Website enquiry: ${typeLabel}`,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.warn(`[contact] email notification failed (HTTP ${response.status})`);
    }
  } catch {
    console.warn("[contact] email notification failed (network error)");
  }
}
