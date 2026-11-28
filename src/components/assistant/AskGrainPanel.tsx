"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { starPoints } from "@/lib/star";
import { ReplyText } from "./ReplyText";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  /** Local notices (errors, "not switched on") are never sent back to the model. */
  notice?: boolean;
};

const SUGGESTIONS = [
  "What does Grain Coast Labs do?",
  "Which industries do you work with?",
  "When does the Academy start?",
  "How can my organisation partner with you?",
];

const MAX_CHARS = 1500;
const OFFLINE =
  "I couldn't reach the server. Please check your connection and try again, or use the [contact form](/contact).";
const STAR = starPoints(12, 12.9, 9);

type AskGrainPanelProps = {
  open: boolean;
  onClose: () => void;
};

/** The Ask Grain chat window. Loaded only when a visitor first opens it. */
export function AskGrainPanel({ open, onClose }: AskGrainPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Focus the question box when the window opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest text in view while a reply streams in.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages]);

  // Stop a reply that is still streaming if the window is closed.
  useEffect(() => {
    if (!open) abortRef.current?.abort();
  }, [open]);

  function appendToReply(text: string, notice = false) {
    setMessages((current) => {
      const next = [...current];
      const last = next[next.length - 1];
      next[next.length - 1] = { ...last, content: last.content + text, notice: notice || last.notice };
      return next;
    });
  }

  async function ask(question: string) {
    const text = question.trim().slice(0, MAX_CHARS);
    if (!text || busy) return;

    const history = [...messages.filter((m) => !m.notice), { role: "user" as const, content: text }];
    setMessages((current) => [...current, { role: "user", content: text }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        appendToReply(data?.message ?? OFFLINE, true);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        appendToReply(decoder.decode(value, { stream: true }));
      }
    } catch {
      if (!controller.signal.aborted) appendToReply(OFFLINE, true);
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  function handleInputKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends; Shift+Enter starts a new line.
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void ask(input);
    }
  }

  const waiting = busy && messages[messages.length - 1]?.content === "";

  return (
    <section
      id="ask-grain-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="ask-grain-title"
      hidden={!open}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      className="fixed inset-x-0 bottom-0 z-[56] flex h-[88dvh] flex-col overflow-hidden border-t border-line-strong bg-night shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:h-[min(640px,calc(100dvh-6rem))] sm:w-[400px] sm:rounded-card sm:border"
    >
      <header className="theme-ink flex items-center justify-between gap-3 bg-night px-4 py-3">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-control border border-line-strong text-accent">
            <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
              <polygon points={STAR} fill="currentColor" />
            </svg>
          </span>
          <div className="flex flex-col">
            <h2 id="ask-grain-title" className="text-base">
              Ask Grain
            </h2>
            <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">AI assistant · can make mistakes</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Ask Grain"
          className="inline-flex size-11 items-center justify-center rounded-control text-heading hover:text-accent"
        >
          <Icon name="close" size={20} />
        </button>
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-busy={busy}
        aria-label="Conversation with Ask Grain"
        className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4 text-[15px] leading-relaxed"
      >
        <div className="max-w-[90%] self-start rounded-card border border-line bg-surface px-4 py-3 text-body">
          Hi, I&apos;m Ask Grain. Ask me anything about Grain Coast Labs: our services, the
          industries we work in, the Academy, or how to work with us.
        </div>

        {messages.length === 0 ? (
          <ul aria-label="Suggested questions" className="flex flex-col items-start gap-2">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => void ask(s)}
                  className="min-h-11 rounded-pill border border-line-strong px-3 py-2 text-left text-sm text-heading hover:border-heading"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="max-w-[85%] self-end rounded-card bg-heading px-4 py-2.5 whitespace-pre-wrap text-night">
              <span className="sr-only">You: </span>
              {m.content}
            </div>
          ) : m.content ? (
            <div key={i} className="max-w-[90%] self-start rounded-card border border-line bg-surface px-4 py-3 text-body">
              <span className="sr-only">Ask Grain: </span>
              <ReplyText text={m.content} onNavigate={onClose} />
            </div>
          ) : null,
        )}

        {waiting ? (
          <p className="self-start font-mono text-xs tracking-[0.1em] text-muted uppercase">
            Ask Grain is thinking…
          </p>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 border-t border-line px-4 py-3">
        <div className="flex items-end gap-2">
          <label htmlFor="ask-grain-input" className="sr-only">
            Your question
          </label>
          <textarea
            ref={inputRef}
            id="ask-grain-input"
            rows={1}
            maxLength={MAX_CHARS}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKey}
            placeholder="Ask a question…"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-control border border-line-input bg-surface px-3 py-2.5 text-body placeholder:text-muted"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label={busy ? "Sending" : "Send question"}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-heading text-night disabled:opacity-40"
          >
            <Icon name="arrow" size={18} />
          </button>
        </div>
        <p className="text-xs text-muted">
          Answers come from AI and may be wrong. Don&apos;t share personal or sensitive information.
        </p>
      </form>
    </section>
  );
}
