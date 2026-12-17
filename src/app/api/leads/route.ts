import { NextResponse } from "next/server";
import { leadSchema, fieldErrors, UPLOAD_LIMITS } from "@/lib/lead-schema";
import { deliverLead, channels, type Attachment } from "@/lib/lead-delivery";
import { site } from "@/config/site";

export const runtime = "nodejs";

/** Very small in-memory rate limit (per server instance). Use a shared store for heavy traffic. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many requests. Please call us instead." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ message: "We couldn't read that submission. Please try again." }, { status: 400 });
  }

  // Spam checks: honeypot field and minimum time on the form.
  const startedAt = Number(form.get("startedAt") ?? 0);
  if (String(form.get("company") ?? "") !== "" || (startedAt && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: true, message: "Thanks! We'll be in touch." }); // silently drop
  }

  const raw: Record<string, string> = {};
  form.forEach((v, k) => {
    if (typeof v === "string") raw[k] = v;
  });
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const photos = form.getAll("photos").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (photos.length > UPLOAD_LIMITS.maxFiles) {
    return NextResponse.json({ message: `Please attach no more than ${UPLOAD_LIMITS.maxFiles} photos.` }, { status: 422 });
  }
  let total = 0;
  const files: Attachment[] = [];
  for (const f of photos) {
    total += f.size;
    if (!UPLOAD_LIMITS.types.includes(f.type) || f.size > UPLOAD_LIMITS.maxBytes) {
      return NextResponse.json({ message: `"${f.name}" isn't a supported photo or is larger than 3 MB.` }, { status: 422 });
    }
    files.push({ filename: f.name.slice(0, 80), contentType: f.type, content: Buffer.from(await f.arrayBuffer()) });
  }
  if (total > UPLOAD_LIMITS.maxTotalBytes) {
    return NextResponse.json({ message: "Your photos are too large together. Please attach fewer." }, { status: 413 });
  }

  const result = await deliverLead(parsed.data, files);
  if (!result.ok) {
    const message =
      result.reason === "not-configured"
        ? `Online requests aren't switched on yet. Please call ${site.phone.display} and we'll help right away.`
        : `We couldn't send your request just now. Please try again or call ${site.phone.display}.`;
    return NextResponse.json({ message }, { status: 503 });
  }

  return NextResponse.json({
    ok: true,
    message:
      parsed.data.type === "inspection"
        ? "Thanks! We'll call or text to confirm your inspection time."
        : "Thanks! We'll be in touch to schedule your free estimate.",
  });
}

/** Status check for go-live: shows which delivery channels are switched on (never shows keys). */
export async function GET() {
  const c = channels();
  return NextResponse.json({ formspree: c.formspree, email: c.email, webhook: c.webhook, ready: c.formspree || c.email || c.webhook });
}
