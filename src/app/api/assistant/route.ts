import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { readJson } from "@/lib/api";
import { getAssistantClient } from "@/lib/assistant/client";
import { knowledgeBase } from "@/lib/assistant/knowledge";
import { assistantInstructions } from "@/lib/assistant/prompt";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * POST /api/assistant: Ask Grain, the website's AI assistant.
 *
 * Request: { messages: [{ role: "user" | "assistant", content: string }, …] }
 * (the conversation so far, ending with the visitor's new question).
 * Response: the reply as a plain-text stream, or JSON { ok: false, message }
 * with 400/422/429/503 when it can't answer.
 *
 * Privacy: message text is never logged; only token counts and stop reasons.
 */

const MAX_TURNS = 12; // messages sent to the model (older turns are dropped)
const MAX_CHARS = 1500; // per message

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(MAX_CHARS),
      }),
    )
    .min(1)
    .max(40),
});

const NOT_CONFIGURED =
  "Ask Grain isn't switched on yet. Please use the [contact form](/contact) and the team will reply.";
const REFUSAL_REPLY =
  "Sorry, I can't help with that. I can answer questions about Grain Coast Labs, our services and how to work with us.";
const ERROR_REPLY =
  "Sorry, I couldn't answer just now. Please try again in a moment, or use the [contact form](/contact).";

function json(body: { ok: false; message: string }, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

export async function POST(request: Request) {
  // Vercel AI Gateway (built-in sign-in on Vercel, or AI_GATEWAY_API_KEY),
  // else ANTHROPIC_API_KEY. See src/lib/assistant/client.ts.
  const assistant = await getAssistantClient();
  if (!assistant) {
    return json({ ok: false, message: NOT_CONFIGURED }, 503);
  }
  const { client, model } = assistant;

  // Chat is chattier than a form: 30 messages per visitor per 15 minutes.
  const limit = rateLimit(`assistant:${clientIp(request)}`, 30);
  if (!limit.ok) {
    return json(
      { ok: false, message: "You've sent a lot of questions in a short time. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJson(request);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, message: `Please keep each message under ${MAX_CHARS} characters.` },
      422,
    );
  }

  // Keep the most recent turns, starting with a visitor message, ending with one.
  let history = parsed.data.messages.slice(-MAX_TURNS);
  while (history.length && history[0].role !== "user") history = history.slice(1);
  if (!history.length || history[history.length - 1].role !== "user") {
    return json({ ok: false, message: "Please type a question." }, 400);
  }
  const messages: Anthropic.MessageParam[] = history.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const stream = client.messages.stream({
    model,
    max_tokens: 1024, // replies are meant to be short; this caps cost per message
    system: [
      { type: "text", text: assistantInstructions },
      // Stable knowledge base, cached: repeat questions read it at ~10% cost.
      { type: "text", text: knowledgeBase, cache_control: { type: "ephemeral" } },
    ],
    messages,
  });

  // Stop generating (and billing) if the visitor closes the chat.
  request.signal.addEventListener("abort", () => stream.abort());

  const encoder = new TextEncoder();
  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sentText = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" && !sentText) {
          controller.enqueue(encoder.encode(REFUSAL_REPLY));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…"));
        }
        const u = final.usage;
        console.info(
          `[assistant] reply ok stop=${final.stop_reason} in=${u.input_tokens} cache_read=${u.cache_read_input_tokens ?? 0} cache_write=${u.cache_creation_input_tokens ?? 0} out=${u.output_tokens}`,
        );
      } catch (error) {
        if (request.signal.aborted) {
          controller.close();
          return;
        }
        if (error instanceof Anthropic.AuthenticationError) {
          console.error(`[assistant] sign-in rejected (${assistant.via})`);
        } else if (error instanceof Anthropic.RateLimitError) {
          console.warn(`[assistant] rate limit reached (${assistant.via})`);
        } else if (error instanceof Anthropic.APIError) {
          // The provider's own error text (never the visitor's message), e.g. a
          // billing or access problem, so it can be fixed from the logs.
          console.error(`[assistant] API error ${error.status} (${assistant.via}): ${error.message.slice(0, 800)}`);
        } else {
          console.error("[assistant] stream failed (network or server error)");
        }
        controller.enqueue(encoder.encode(sentText ? `\n\n${ERROR_REPLY}` : ERROR_REPLY));
      }
      controller.close();
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
