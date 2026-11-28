import { isBot, json, readJson } from "@/lib/api";
import { db } from "@/lib/db";
import { notifyNewContact } from "@/lib/notify";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema, fieldErrors } from "@/lib/validation";

/** POST /api/contact: save a contact-form message. */
export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`);
  if (!limit.ok) {
    return json(
      { ok: false, message: "Too many messages in a short time. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJson(request);
  if (!body) return json({ ok: false, message: "Invalid request." }, 400);

  // Bots fill in the hidden field: pretend it worked, save nothing.
  if (isBot(body)) return json({ ok: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) },
      422,
    );
  }

  const data = parsed.data;
  try {
    const saved = await db.contactMessage.create({
      data: {
        name: data.fullName,
        email: data.email,
        organization: data.organization,
        phone: data.phone,
        type: data.type,
        sector: data.sector,
        message: data.message,
      },
      select: { id: true },
    });
    // Log only an id and the category, never the person's details or message.
    console.info(`[contact] saved message ${saved.id} (type: ${data.type})`);
  } catch {
    console.error("[contact] could not save message (database error)");
    return json({ ok: false, message: "We couldn't save your message right now." }, 500);
  }

  await notifyNewContact(data);
  return json({ ok: true });
}
