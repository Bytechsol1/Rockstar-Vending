import { z } from "zod";
const required = (label: string, max = 120) => z.string().trim().min(1,label+" is required.").max(max,"Use "+max+" characters or fewer.");
const optional = (max = 500) => z.string().trim().max(max);
const noPaymentDetails = (value: string) => !/(?:\d[ -]?){13,19}/.test(value);
const phone = z.string().trim().max(25).refine(value => !value || /^[+()\d .-]{7,25}$/.test(value),"Enter a valid phone number.");
export const issueTypes = ["Payment issue","Product not dispensed","Refund request","Machine not working","Accessibility issue","Privacy request","Other"] as const;
export const supportSchema = z.object({
  name: required("Name",100), email: z.string().trim().max(254).refine(value => !value || z.email().safeParse(value).success,"Enter a valid email address."),
  phone, location: required("Machine location",200),
  machine: z.string().trim().max(80).regex(/^[a-zA-Z0-9 _.-]*$/,"Use letters, numbers, spaces, dots, underscores, or hyphens."),
  issue: z.enum(issueTypes,{error:"Choose an issue."}),
  occurredAt: required("Date and time",30).refine(value => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) && Number.isFinite(Date.parse(value)),"Enter a valid date and time."),
  product: optional(120), amount: z.string().trim().regex(/^(?:\d{1,5}(?:\.\d{1,2})?)?$/,"Use an amount such as 2.50."), currency: optional(30),
  description: required("Description",2000).min(10,"Please describe the issue in at least 10 characters.").refine(noPaymentDetails,"Please remove card numbers or banking details."),
  consent: z.literal(true,{error:"Please agree to the support privacy notice."}),
}).superRefine((value,ctx) => { if (!value.email && !value.phone) ctx.addIssue({code:"custom",path:["email"],message:"Add an email address or phone number so we can reply."}); });
export type SupportValues = z.infer<typeof supportSchema>;
export const envelopeSchema = z.object({
  requestId:z.uuid(), startedAt:z.number().int().positive(), website:z.string().max(200),
  turnstileToken:z.string().max(2048).optional(), timezone:z.string().max(80).optional(), data:z.unknown(),
});