import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { getVercelOidcToken } from "@vercel/oidc";

/**
 * How Ask Grain reaches Claude. Checked in this order:
 *
 * 1. AI_GATEWAY_API_KEY: Vercel AI Gateway with a key (any host, including
 *    local development).
 * 2. ASK_GRAIN_AI=on, deployed on Vercel: Vercel AI Gateway signed in with
 *    the project's built-in OIDC token. No key needed; usage is billed to the
 *    Vercel team's AI Gateway balance (Claude needs paid AI Gateway credit:
 *    the free tier has no Claude models).
 * 3. ANTHROPIC_API_KEY: straight to Anthropic.
 *
 * Returns null when none is available, so the chat can say it isn't
 * switched on yet instead of failing.
 */

/** True when Ask Grain's AI is set up. When false, the site shows a plain
 *  welcome with links instead of the chat. Read at build/render time. */
export function assistantEnabled(): boolean {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.ASK_GRAIN_AI === "on",
  );
}

const GATEWAY_URL = "https://ai-gateway.vercel.sh";

/** Claude Haiku: fast and low cost, a good fit for short answers about the company. */
const GATEWAY_MODEL = "anthropic/claude-haiku-5.5";
const ANTHROPIC_MODEL = "claude-haiku-5-5";

export type AssistantClient = {
  client: Anthropic;
  model: string;
  via: "gateway" | "anthropic";
};

async function oidcToken(): Promise<string | null> {
  try {
    // Must run inside the request: on Vercel the token arrives with each
    // request and rotates within the hour.
    return (await getVercelOidcToken()) || null;
  } catch {
    return null; // Not on Vercel and no `vercel env pull` token locally.
  }
}

export async function getAssistantClient(): Promise<AssistantClient | null> {
  const gatewayKey =
    process.env.AI_GATEWAY_API_KEY ||
    (process.env.ASK_GRAIN_AI === "on" ? await oidcToken() : null);
  if (gatewayKey) {
    return {
      client: new Anthropic({ apiKey: gatewayKey, baseURL: GATEWAY_URL }),
      model: GATEWAY_MODEL,
      via: "gateway",
    };
  }

  if (process.env.ANTHROPIC_API_KEY) {
    return {
      client: new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }),
      model: ANTHROPIC_MODEL,
      via: "anthropic",
    };
  }

  return null;
}
