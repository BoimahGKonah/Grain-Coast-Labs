import "server-only";

/**
 * JSON response shapes shared by the form route handlers:
 *   200 { ok: true }
 *   400 { ok: false, message }                  bad request body
 *   422 { ok: false, errors: { field: message } } validation failed
 *   429 { ok: false, message }                  rate limited
 *   500 { ok: false, message }                  unexpected server error
 */
export type ApiResult =
  | { ok: true }
  | { ok: false; message: string; errors?: Record<string, string> };

export function json(body: ApiResult, status = 200, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

/** Name of the hidden "honeypot" field. Real people never fill it in. */
export const HONEYPOT_FIELD = "website";

/** Parse a JSON body, or null if it isn't a JSON object. */
export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** True if the honeypot field was filled in, i.e. probably a bot. */
export function isBot(body: Record<string, unknown>): boolean {
  const value = body[HONEYPOT_FIELD];
  return typeof value === "string" && value.trim().length > 0;
}
