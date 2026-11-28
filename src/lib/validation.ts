import { z } from "zod";
import { waitlist } from "@/content/academy";
import { contactTypes } from "@/data/contact-options";
import { counties } from "@/data/counties";
import { industries } from "@/data/industries";

/**
 * Server-side validation for every form (used by the /api route handlers).
 * Messages are written to be shown directly under each field.
 */

const requiredText = (message: string, max: number) =>
  z
    .string({ error: message })
    .trim()
    .min(1, message)
    .max(max, `Please keep this under ${max} characters.`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .optional()
    .transform((v) => (v ? v : undefined));

const email = z
  .string({ error: "Enter your email address." })
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email("Enter a valid email address, like name@example.com."));

const oneOf = <T extends readonly string[]>(values: T, message: string) =>
  z
    .string({ error: message })
    .refine((v): v is T[number] => (values as readonly string[]).includes(v), message);

const industryIds = industries.map((i) => i.id);

export const contactSchema = z.object({
  fullName: requiredText("Enter your full name.", 120),
  email,
  organization: optionalText(160),
  phone: optionalText(40).refine(
    (v) => !v || /^[+\d\s().-]{6,}$/.test(v),
    "Enter a phone number using digits, spaces and an optional +, like +231 77 000 0000.",
  ),
  type: oneOf(
    contactTypes.map((t) => t.value),
    "Choose what you're reaching out about.",
  ),
  sector: optionalText(60).refine(
    (v) => !v || industryIds.includes(v),
    "Choose a sector from the list.",
  ),
  message: z
    .string({ error: "Tell us a little about what you need." })
    .trim()
    .min(20, "Please write at least 20 characters so we understand what you need.")
    .max(5000, "Please keep your message under 5,000 characters."),
  consent: z.literal(true, {
    error: "Please confirm we may use these details to reply to you.",
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const subscribeSchema = z.discriminatedUnion("list", [
  z.object({
    list: z.literal("newsletter"),
    email,
  }),
  z.object({
    list: z.literal("academy"),
    email,
    name: requiredText("Enter your full name.", 120),
    track: oneOf(waitlist.trackOptions, "Choose a track."),
    county: oneOf(counties, "Choose your county."),
  }),
]);

export type SubscribeInput = z.infer<typeof subscribeSchema>;

/** First error message per field, e.g. { email: "Enter a valid email…" }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const flat = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  return Object.fromEntries(
    Object.entries(flat)
      .filter(([, messages]) => messages && messages.length > 0)
      .map(([field, messages]) => [field, messages![0]]),
  );
}
