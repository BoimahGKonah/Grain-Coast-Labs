"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { HoneypotField, SelectField, TextField } from "@/components/ui/FormField";
import { FormStatus } from "@/components/ui/FormStatus";
import { waitlist } from "@/content/academy";
import { counties } from "@/data/counties";
import { focusFirstError, formValues, useFormSubmit } from "@/lib/use-form-submit";

/** Academy waitlist: saved via POST /api/subscribe (list "academy"). */
export function WaitlistForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const { status, message, errors, submit, handleChange } = useFormSubmit("/api/subscribe");

  useEffect(() => {
    if (status === "error") focusFirstError(formRef.current, errors);
    if (status === "success") successRef.current?.focus();
  }, [status, errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submit({ ...formValues(event.currentTarget), list: "academy" });
  }

  if (status === "success") {
    return (
      <p
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="text-lg font-medium text-green focus:outline-none"
      >
        {waitlist.success}
      </p>
    );
  }

  const submitting = status === "submitting";
  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      className="relative flex flex-col gap-5"
    >
      <TextField
        id="waitlist-name"
        name="name"
        label="Full name"
        autoComplete="name"
        required
        error={errors.name}
      />
      <TextField
        id="waitlist-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        placeholder="you@example.com"
        required
        error={errors.email}
      />
      <SelectField
        id="waitlist-track"
        name="track"
        label="Track you're interested in"
        options={waitlist.trackOptions}
        required
        error={errors.track}
      />
      <SelectField
        id="waitlist-county"
        name="county"
        label="County"
        placeholder="Choose your county"
        options={counties}
        required
        error={errors.county}
      />
      <HoneypotField />
      <FormStatus status={status} message={message} />
      <div>
        <Button type="submit" variant="green" icon={submitting ? undefined : "arrow"} disabled={submitting}>
          {submitting ? "Sending…" : "Join the waitlist"}
        </Button>
      </div>
    </form>
  );
}
