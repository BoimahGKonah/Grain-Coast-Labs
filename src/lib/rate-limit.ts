import "server-only";

/**
 * Simple in-memory rate limit: at most `limit` requests per key per window
 * (default 10 per 15 minutes).
 *
 * Good enough to slow down bots and accidental double-submits. It lives in
 * the memory of one server process, so it resets on restart and is not
 * shared between serverless instances; use a shared store (e.g. Redis) if
 * abuse becomes a real problem.
 */
const LIMIT = 10;
const WINDOW_MS = 15 * 60 * 1000;

const hits = new Map<string, number[]>();

export function rateLimit(
  key: string,
  limit = LIMIT,
  windowMs = WINDOW_MS,
): { ok: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const retryAfterSeconds = Math.ceil((recent[0] + windowMs - now) / 1000);
    return { ok: false, retryAfterSeconds };
  }

  recent.push(now);
  hits.set(key, recent);

  // Occasionally drop keys with no recent activity so the map can't grow forever.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return { ok: true, retryAfterSeconds: 0 };
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
