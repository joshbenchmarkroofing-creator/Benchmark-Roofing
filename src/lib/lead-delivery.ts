import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Lead } from "./lead-schema";
import { site } from "@/config/site";

export type Attachment = { filename: string; contentType: string; content: Buffer };

/**
 * Lead delivery channels. Configure one or both with environment variables:
 *
 *  EMAIL (Resend — https://resend.com)
 *    RESEND_API_KEY     API key from Resend
 *    LEAD_EMAIL_TO      Where leads go, e.g. "office@yourdomain.com" (comma-separate several)
 *    LEAD_EMAIL_FROM    Optional. Sender on your Resend-verified domain. Defaults to
 *                       "Benchmark Roofing <leads@DOMAIN>", where DOMAIN comes from NEXT_PUBLIC_SITE_URL / site.url
 *    LEAD_SEND_CONFIRMATION  "true" to email the homeowner a confirmation
 *
 *  FORMSPREE (https://formspree.io — simplest; free plan, no domain setup)
 *    FORMSPREE_ENDPOINT  Optional override of DEFAULT_FORMSPREE_ENDPOINT below, e.g.
 *                        "https://formspree.io/f/abcdwxyz" (the bare form ID also works),
 *                        or "off". Photos aren't sent:
 *                        file uploads need a paid Formspree plan, so the lead notes
 *                        how many photos the homeowner attached.
 *
 *  WEBHOOK (Zapier, Make, n8n, a CRM such as JobNimbus/AccuLynx/HubSpot, Google Sheets via Apps Script…)
 *    LEAD_WEBHOOK_URL     HTTPS endpoint that accepts JSON
 *    LEAD_WEBHOOK_SECRET  Optional; sent as the X-Webhook-Secret header
 *
 *  In development with neither configured, leads are written to ./.leads/
 *  so the full flow can be tested locally.
 */
/** Sender address. Uses LEAD_EMAIL_FROM if set, otherwise leads@<site domain>. */
export function emailFrom() {
  if (process.env.LEAD_EMAIL_FROM?.trim()) return process.env.LEAD_EMAIL_FROM.trim();
  const host = new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url).hostname.replace(/^www\./, "");
  return `Benchmark Roofing <leads@${host}>`;
}

/**
 * Benchmark's Formspree form. Used when FORMSPREE_ENDPOINT isn't set, so leads work
 * without any hosting settings. Set FORMSPREE_ENDPOINT to override it, or set it
 * to "off" to switch Formspree off.
 */
const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xwlbqzlg";

/** The Formspree endpoint as a full URL. Accepts the full endpoint or just the form ID. */
function formspreeUrl() {
  const v = process.env.FORMSPREE_ENDPOINT?.trim() || DEFAULT_FORMSPREE_ENDPOINT;
  if (v.toLowerCase() === "off") return "";
  return /^https?:\/\//i.test(v) ? v : `https://formspree.io/f/${v.replace(/^\/?(f\/)?/, "")}`;
}

export const channels = () => ({
  formspree: Boolean(formspreeUrl()),
  email: Boolean(process.env.RESEND_API_KEY?.trim() && process.env.LEAD_EMAIL_TO?.trim()),
  webhook: Boolean(process.env.LEAD_WEBHOOK_URL),
  devLog: process.env.NODE_ENV !== "production",
});

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(lead: Lead) {
  const r: [string, string][] = [
    ["Request", lead.type === "inspection" ? "Inspection" : "Free estimate"],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Preferred contact", lead.contactMethod],
    ["Address", `${lead.address} ${lead.zip}`],
    ["Service", lead.service],
  ];
  if (lead.preferredDate) r.push(["Preferred date", lead.preferredDate]);
  if (lead.preferredTime) r.push(["Time window", lead.preferredTime]);
  if (lead.reason) r.push(["Reason", lead.reason]);
  if (lead.roofAge) r.push(["Roof age", lead.roofAge]);
  if (lead.timeline) r.push(["Timeline", lead.timeline]);
  if (lead.estimateSummary) r.push(["Estimator", lead.estimateSummary]);
  if (lead.message) r.push(["Message", lead.message]);
  if (lead.source) r.push(["Page", lead.source]);
  return r;
}

async function sendEmail(lead: Lead, files: Attachment[]) {
  const subject = `${lead.type === "inspection" ? "Inspection request" : "New estimate request"}: ${lead.name} (${lead.zip})`;
  const html = `<h2 style="font-family:Arial">${esc(subject)}</h2><table cellpadding="6" style="font-family:Arial;font-size:14px;border-collapse:collapse">${rows(lead)
    .map(([k, v]) => `<tr><td style="color:#5b6770;vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table><p style="font-family:Arial;color:#5b6770">${files.length} photo(s) attached.</p>`;
  const text = rows(lead).map(([k, v]) => `${k}: ${v}`).join("\n");

  const send = (body: Record<string, unknown>) =>
    fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(async (r) => {
      if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    });

  await send({
    from: emailFrom(),
    to: process.env.LEAD_EMAIL_TO!.split(",").map((s) => s.trim()).filter(Boolean),
    reply_to: lead.email,
    subject,
    html,
    text,
    attachments: files.map((f) => ({ filename: f.filename, content: f.content.toString("base64") })),
  });

  if (process.env.LEAD_SEND_CONFIRMATION === "true") {
    await send({
      from: emailFrom(),
      to: [lead.email],
      subject: `We received your ${lead.type === "inspection" ? "inspection request" : "estimate request"}`,
      text: `Hi ${lead.name.split(" ")[0]},\n\nThanks for contacting ${site.name}. We received your request and will reach out soon${lead.type === "inspection" ? " to confirm your inspection time" : " to schedule your free estimate"}.\n\nIf you need us sooner, call ${site.phone.display}.\n\n${site.name}`,
    }).catch((e) => console.error("[leads] confirmation email failed", e));
  }
}

async function sendFormspree(lead: Lead, files: Attachment[]) {
  const subject = `${lead.type === "inspection" ? "Inspection request" : "New estimate request"}: ${lead.name} (${lead.zip})`;
  const fields: Record<string, string> = Object.fromEntries(rows(lead));
  if (files.length) {
    fields["Photos"] = `The homeowner attached ${files.length} photo(s) on the website. Photos can't come through this form service, so ask them to text or email them.`;
  }
  const res = await fetch(formspreeUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...fields, email: lead.email, _replyto: lead.email, _subject: subject }),
  });
  if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
}

async function sendWebhook(lead: Lead, files: Attachment[]) {
  const res = await fetch(process.env.LEAD_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
    },
    body: JSON.stringify({
      receivedAt: new Date().toISOString(),
      business: site.name,
      lead,
      photos: files.map((f) => ({ filename: f.filename, contentType: f.contentType, base64: f.content.toString("base64") })),
    }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

async function writeDevLog(lead: Lead, files: Attachment[]) {
  const dir = path.join(process.cwd(), ".leads");
  await fs.mkdir(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  await fs.writeFile(path.join(dir, `${stamp}.json`), JSON.stringify({ lead, photos: files.map((f) => f.filename) }, null, 2));
  for (const f of files) await fs.writeFile(path.join(dir, `${stamp}-${f.filename.replace(/[^\w.-]/g, "_")}`), f.content);
  console.info(`[leads] DEV: saved lead to .leads/${stamp}.json (configure FORMSPREE_ENDPOINT, RESEND_* or LEAD_WEBHOOK_URL to deliver for real)`);
}

/** Delivers to every configured channel. Succeeds if at least one channel succeeds. */
export async function deliverLead(lead: Lead, files: Attachment[]) {
  const c = channels();
  const jobs: { name: string; run: () => Promise<void> }[] = [];
  if (c.formspree) jobs.push({ name: "formspree", run: () => sendFormspree(lead, files) });
  if (c.email) jobs.push({ name: "email", run: () => sendEmail(lead, files) });
  if (c.webhook) jobs.push({ name: "webhook", run: () => sendWebhook(lead, files) });
  if (!jobs.length && c.devLog) jobs.push({ name: "dev-log", run: () => writeDevLog(lead, files) });
  if (!jobs.length) return { ok: false as const, reason: "not-configured" as const, delivered: [] as string[] };

  const results = await Promise.allSettled(jobs.map((j) => j.run()));
  const delivered = jobs.filter((_, i) => results[i].status === "fulfilled").map((j) => j.name);
  results.forEach((r, i) => r.status === "rejected" && console.error(`[leads] ${jobs[i].name} failed`, r.reason));
  return delivered.length ? { ok: true as const, delivered } : { ok: false as const, reason: "failed" as const, delivered };
}
