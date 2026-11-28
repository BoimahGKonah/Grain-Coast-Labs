import { isBot, json, readJson } from "@/lib/api";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { fieldErrors, subscribeSchema } from "@/lib/validation";

/**
 * POST /api/subscribe: add someone to the newsletter or the Academy waitlist.
 * Signing up twice for the same list is not an error: the entry is updated.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`subscribe:${clientIp(request)}`);
  if (!limit.ok) {
    return json(
      { ok: false, message: "Too many sign-ups in a short time. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJson(request);
  if (!body) return json({ ok: false, message: "Invalid request." }, 400);
  if (isBot(body)) return json({ ok: true });

  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) },
      422,
    );
  }

  const data = parsed.data;
  const details =
    data.list === "academy"
      ? { name: data.name, track: data.track, county: data.county }
      : {};

  try {
    await db.subscriber.upsert({
      where: { email_list: { email: data.email, list: data.list } },
      create: { email: data.email, list: data.list, ...details },
      update: details,
    });
    console.info(`[subscribe] saved ${data.list} sign-up`);
  } catch {
    console.error("[subscribe] could not save sign-up (database error)");
    return json({ ok: false, message: "We couldn't save your sign-up right now." }, 500);
  }

  return json({ ok: true });
}
