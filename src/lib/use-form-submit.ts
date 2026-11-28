"use client";

import { useState, type FormEvent } from "react";
import { contactInfo } from "@/data/navigation";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

/** Shown when the server can't be reached or fails unexpectedly. */
export const FALLBACK_MESSAGE = `We couldn't reach our server. Please try again in a moment, or email us directly at ${contactInfo.email}.`;

/**
 * Posts a form as JSON and tracks status, the top-level message and
 * per-field errors returned by the API (422).
 */
export function useFormSubmit(url: string) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(payload: Record<string, unknown>): Promise<boolean> {
    setStatus("submitting");
    setMessage("");
    setErrors({});

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok: boolean; message?: string; errors?: Record<string, string> }
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        return true;
      }
      if (response.status === 422 && data?.errors) {
        setErrors(data.errors);
        setMessage(data.message ?? "Please check the highlighted fields.");
      } else if (response.status === 429 && data?.message) {
        setMessage(data.message);
      } else {
        setMessage(FALLBACK_MESSAGE);
      }
    } catch {
      // Offline, DNS failure, server down…
      setMessage(FALLBACK_MESSAGE);
    }
    setStatus("error");
    return false;
  }

  /** Clear one field's error once the person edits it. */
  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  /** Form onChange handler: clears the error of whichever field changed. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement
    ) {
      clearError(target.name);
    }
  }

  return { status, message, errors, submit, clearError, handleChange };
}

/** Plain object from a form's fields (checkboxes become true/false). */
export function formValues(form: HTMLFormElement): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const element of Array.from(form.elements)) {
    if (
      !(element instanceof HTMLInputElement) &&
      !(element instanceof HTMLSelectElement) &&
      !(element instanceof HTMLTextAreaElement)
    ) {
      continue;
    }
    if (!element.name) continue;
    values[element.name] =
      element instanceof HTMLInputElement && element.type === "checkbox"
        ? element.checked
        : element.value;
  }
  return values;
}

/** Move focus to the first field with an error (in DOM order). */
export function focusFirstError(form: HTMLFormElement | null, errors: Record<string, string>) {
  if (!form) return;
  const first = Array.from(form.elements).find(
    (el) => el instanceof HTMLElement && "name" in el && (el as HTMLInputElement).name in errors,
  ) as HTMLElement | undefined;
  first?.focus();
}
