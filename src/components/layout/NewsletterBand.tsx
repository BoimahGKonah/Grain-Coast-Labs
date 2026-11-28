"use client";

import { useEffect, useRef, type FormEvent } from "react";
// Direct imports (not the @/components/ui index) keep unrelated components
// out of the JavaScript every page downloads.
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HoneypotField } from "@/components/ui/FormField";
import { FormStatus } from "@/components/ui/FormStatus";
import { formValues, useFormSubmit } from "@/lib/use-form-submit";

/**
 * Newsletter sign-up shown above the footer on every page.
 * Saved via POST /api/subscribe (list "newsletter").
 */
export function NewsletterBand() {
  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const { status, message, errors, submit, clearError } = useFormSubmit("/api/subscribe");
  const error = errors.email;

  useEffect(() => {
    if (status === "error" && error) inputRef.current?.focus();
    if (status === "success") successRef.current?.focus();
  }, [status, error]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submit({ ...formValues(event.currentTarget), list: "newsletter" });
  }

  const submitting = status === "submitting";

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-line bg-deep py-12 md:py-16"
    >
      <Container className="grid items-end gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3">
          <Eyebrow>Newsletter</Eyebrow>
          <h2 id="newsletter-heading" className="text-2xl md:text-3xl">
            AI, innovation and digital transformation, from a Liberian
            perspective.
          </h2>
        </div>

        <div>
          {status === "success" ? (
            <p
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="text-lg font-medium text-green focus:outline-none"
            >
              Thanks, you&apos;re subscribed.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              onChange={() => clearError("email")}
              noValidate
              className="relative flex flex-col gap-2"
            >
              <label htmlFor="newsletter-email" className="text-sm font-medium text-body">
                Email address
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  ref={inputRef}
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "newsletter-email-error" : undefined}
                  className="min-h-12 w-full min-w-0 rounded-control border border-line-input bg-surface px-4 text-body placeholder:text-muted aria-[invalid=true]:border-danger"
                />
                <Button type="submit" className="shrink-0" disabled={submitting}>
                  {submitting ? "Sending…" : "Subscribe"}
                </Button>
              </div>
              {error ? (
                <p id="newsletter-email-error" className="text-sm font-medium text-danger">
                  {error}
                </p>
              ) : null}
              <HoneypotField />
              {error ? null : <FormStatus status={status} message={message} />}
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
