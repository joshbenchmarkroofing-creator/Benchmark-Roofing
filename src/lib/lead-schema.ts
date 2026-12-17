import { z } from "zod";

/** Shared by the browser forms and the /api/leads route, so rules never drift. */
const phoneDigits = (v: string) => v.replace(/\D/g, "");

export const leadSchema = z
  .object({
    type: z.enum(["estimate", "inspection"]),
    name: z.string().trim().min(2, "Please enter your full name.").max(100),
    phone: z
      .string()
      .trim()
      .refine((v) => {
        const d = phoneDigits(v);
        return d.length === 10 || (d.length === 11 && d.startsWith("1"));
      }, "Please enter a 10-digit phone number."),
    email: z.string().trim().email("Please enter a valid email address.").max(160),
    address: z.string().trim().min(5, "Please enter the property address.").max(200),
    zip: z.string().trim().regex(/^\d{5}$/, "Please enter a 5-digit ZIP code."),
    service: z.string().trim().min(1, "Please choose a service.").max(80),
    contactMethod: z.enum(["phone", "text", "email"]).default("phone"),
    timeline: z.string().trim().max(60).optional().default(""),
    roofAge: z.string().trim().max(40).optional().default(""),
    message: z.string().trim().max(2000, "Please keep your message under 2,000 characters.").optional().default(""),
    preferredDate: z.string().trim().max(20).optional().default(""),
    preferredTime: z.string().trim().max(40).optional().default(""),
    reason: z.string().trim().max(80).optional().default(""),
    estimateSummary: z.string().trim().max(600).optional().default(""),
    consent: z.literal("yes", { message: "Please confirm we may contact you about your request." }),
    source: z.string().trim().max(200).optional().default(""),
  })
  .superRefine((d, ctx) => {
    if (d.type === "inspection") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.preferredDate)) {
        ctx.addIssue({ code: "custom", path: ["preferredDate"], message: "Please choose a preferred date." });
      } else {
        const chosen = new Date(d.preferredDate + "T12:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (chosen < today) ctx.addIssue({ code: "custom", path: ["preferredDate"], message: "Please choose a future date." });
        if (chosen.getDay() === 0) ctx.addIssue({ code: "custom", path: ["preferredDate"], message: "We don't schedule inspections on Sundays." });
      }
      if (!d.preferredTime) ctx.addIssue({ code: "custom", path: ["preferredTime"], message: "Please choose a time window." });
    }
  });

export type Lead = z.infer<typeof leadSchema>;

export const UPLOAD_LIMITS = {
  maxFiles: 5,
  /** Per file, after in-browser compression. */
  maxBytes: 3 * 1024 * 1024,
  /** Keep total under typical serverless body limits (~4.5 MB on Vercel). */
  maxTotalBytes: 4 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
};

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
