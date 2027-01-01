import { z } from "zod";
import { serviceNames } from "./services.ts";

export const budgetOptions = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $10,000",
  "$10,000 – $25,000",
  "Over $25,000",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible",
] as const;

const optionalTrimmed = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  company: optionalTrimmed(120),
  service: z.enum(
    [...serviceNames, "Other"] as unknown as [string, ...string[]],
    { message: "Please select a service." },
  ),
  budget: z.enum(budgetOptions, { message: "Please select an estimated budget." }),
  timeline: z.enum(timelineOptions, { message: "Please select a timeline." }),
  description: z
    .string()
    .trim()
    .min(10, "Please describe your project in a little more detail.")
    .max(3000, "Description is too long (3000 characters maximum)."),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(200).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryFieldErrors = Partial<
  Record<keyof InquiryInput, string>
>;

export function fieldErrorsFromZod(error: z.ZodError): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof InquiryInput] = issue.message;
    }
  }
  return errors;
}
