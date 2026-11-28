"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  CheckboxField,
  HoneypotField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/ui/FormField";
import { FormStatus } from "@/components/ui/FormStatus";
import { contactForm } from "@/content/contact";
import {
  contactTypeAliases,
  contactTypes,
  sectorAliases,
} from "@/data/contact-options";
import { focusFirstError, formValues, useFormSubmit } from "@/lib/use-form-submit";

type SectorOption = { value: string; label: string };

type ContactFormProps = {
  sectors: SectorOption[];
  defaultType?: string;
  defaultSector?: string;
};

/** The contact form. Saved via POST /api/contact. */
export function ContactForm({ sectors, defaultType = "", defaultSector = "" }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const { status, message, errors, submit, handleChange } = useFormSubmit("/api/contact");

  useEffect(() => {
    if (status === "error") focusFirstError(formRef.current, errors);
    if (status === "success") successRef.current?.focus();
  }, [status, errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submit(formValues(event.currentTarget));
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-3 focus:outline-none"
      >
        <h2 className="text-2xl text-green">{contactForm.success.title}</h2>
        <p className="text-lg text-lead">{contactForm.success.text}</p>
      </div>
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
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="contact-name"
          name="fullName"
          label="Full name"
          autoComplete="name"
          required
          error={errors.fullName}
        />
        <TextField
          id="contact-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          placeholder="you@example.com"
          required
          error={errors.email}
        />
        <TextField
          id="contact-organization"
          name="organization"
          label="Organization"
          autoComplete="organization"
          error={errors.organization}
        />
        <TextField
          id="contact-phone"
          name="phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          placeholder="+231 77 000 0000"
          hint={contactForm.phoneHint}
          error={errors.phone}
        />
        <SelectField
          id="contact-type"
          name="type"
          label="I'm reaching out about"
          options={contactTypes}
          defaultValue={defaultType}
          required
          error={errors.type}
        />
        <SelectField
          id="contact-sector"
          name="sector"
          label="Sector"
          placeholder="Not sector-specific"
          allowEmpty
          options={sectors}
          defaultValue={defaultSector}
          error={errors.sector}
        />
      </div>
      <TextAreaField
        id="contact-message"
        name="message"
        label="Your message"
        hint={contactForm.messageHint}
        required
        error={errors.message}
      />
      <CheckboxField
        id="contact-consent"
        name="consent"
        label={contactForm.consentLabel}
        required
        error={errors.consent}
      />
      <HoneypotField />
      <FormStatus status={status} message={message} />
      <div>
        <Button type="submit" icon={submitting ? undefined : "arrow"} disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

/**
 * Reads ?type= and ?sector= from the URL to pre-fill the selects, e.g.
 * /contact?type=partner&sector=energy. Must sit inside <Suspense>.
 */
export function PrefilledContactForm({ sectors }: { sectors: SectorOption[] }) {
  const params = useSearchParams();
  const typeParam = params.get("type") ?? "";
  const sectorParam = params.get("sector") ?? "";

  const type = contactTypeAliases[typeParam] ?? typeParam;
  const sector = sectorAliases[sectorParam] ?? sectorParam;

  const defaultType = contactTypes.some((t) => t.value === type) ? type : "";
  const defaultSector = sectors.some((s) => s.value === sector) ? sector : "";

  // The key remounts the form when the URL changes (e.g. from
  // /contact?type=partner to /contact), so the selects pick up new defaults.
  return (
    <ContactForm
      key={`${defaultType}|${defaultSector}`}
      sectors={sectors}
      defaultType={defaultType}
      defaultSector={defaultSector}
    />
  );
}
