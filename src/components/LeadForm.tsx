"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { CheckCircle2, ImagePlus, Loader2, X, AlertTriangle } from "lucide-react";
import { leadSchema, fieldErrors, UPLOAD_LIMITS } from "@/lib/lead-schema";
import { serviceOptions } from "@/config/services";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";
import { CallLink } from "./CallLink";
import { buttonClass } from "./Button";

type Mode = "estimate" | "inspection";
type Upload = { id: string; file: File; url: string };

const isPreview = process.env.NEXT_PUBLIC_PREVIEW_MODE === "1";

/** Resize photos in the browser so uploads stay small and fast on mobile data. */
async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1600;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.8));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // e.g. HEIC in browsers that can't decode it — send as-is if small enough
  }
}

function tomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function FieldLabel({ uid, name, children, optional }: { uid: string; name: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={`${uid}-${name}`} className="mb-1.5 block text-sm font-medium text-ink">
      {children} {optional ? <span className="font-normal text-slate">(optional)</span> : <span className="text-copper" aria-hidden>*</span>}
    </label>
  );
}

function FieldError({ uid, name, errors }: { uid: string; name: string; errors: Record<string, string> }) {
  return errors[name] ? <p id={`${uid}-${name}-err`} className="mt-1.5 text-sm text-danger">{errors[name]}</p> : null;
}

const timeWindows = ["Morning (8–11 AM)", "Midday (11 AM–2 PM)", "Afternoon (2–5 PM)"];
const inspectionReasons = ["Storm or wind damage", "Active leak", "Buying or selling a home", "Insurance documentation", "Routine check-up", "Other"];

export function LeadForm({ mode, compact = false }: { mode: Mode; compact?: boolean }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [uploadError, setUploadError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const [prefill, setPrefill] = useState<{ service?: string; summary?: string; note?: string }>({});

  useEffect(() => {
    startedAt.current = Date.now();
    // The single-file demo build passes query params through window.__jrQuery.
    const q = new URLSearchParams((window as unknown as { __jrQuery?: string }).__jrQuery ?? window.location.search);
    // Query params are only readable after hydration; reading them here avoids a server/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefill({ service: q.get("service") ?? undefined, summary: q.get("summary") ?? undefined, note: q.get("note") ?? undefined });
  }, []);

  useEffect(() => () => uploads.forEach((u) => URL.revokeObjectURL(u.url)), [uploads]);

  const id = (name: string) => `${uid}-${name}`;

  const collect = () => {
    const fd = new FormData(formRef.current!);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => {
      if (typeof v === "string") data[k] = v;
    });
    data.type = mode;
    data.consent = fd.get("consent") ? "yes" : "";
    return data;
  };

  const validateField = (name: string) => {
    const r = leadSchema.safeParse(collect());
    const errs = r.success ? {} : fieldErrors(r.error);
    setErrors((e) => {
      const next = { ...e };
      if (errs[name]) next[name] = errs[name];
      else delete next[name];
      return next;
    });
  };

  const addFiles = async (list: FileList | File[]) => {
    setUploadError("");
    const incoming = Array.from(list);
    const room = UPLOAD_LIMITS.maxFiles - uploads.length;
    if (incoming.length > room) setUploadError(`You can attach up to ${UPLOAD_LIMITS.maxFiles} photos.`);
    const accepted: Upload[] = [];
    for (const f of incoming.slice(0, Math.max(0, room))) {
      if (!f.type.startsWith("image/")) {
        setUploadError("Only photo files (JPG, PNG, WebP or HEIC) can be attached.");
        continue;
      }
      const c = await compressImage(f);
      if (c.size > UPLOAD_LIMITS.maxBytes) {
        setUploadError(`${f.name} is too large. Please choose a photo under 3 MB.`);
        continue;
      }
      accepted.push({ id: crypto.randomUUID(), file: c, url: URL.createObjectURL(c) });
    }
    const total = [...uploads, ...accepted].reduce((s, u) => s + u.file.size, 0);
    if (total > UPLOAD_LIMITS.maxTotalBytes) {
      setUploadError("Those photos are too large together. Please attach fewer photos.");
      return;
    }
    setUploads((u) => [...u, ...accepted]);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = collect();
    const r = leadSchema.safeParse(data);
    if (!r.success) {
      const errs = fieldErrors(r.error);
      setErrors(errs);
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");

    if (isPreview) {
      await new Promise((res) => setTimeout(res, 700));
      setServerMessage("Preview mode: your entries passed validation, but nothing was sent. On the live site this request goes to the business by email or webhook.");
      setStatus("sent");
      return;
    }

    const fd = new FormData(formRef.current!);
    fd.set("type", mode);
    fd.set("consent", "yes");
    fd.set("startedAt", String(startedAt.current));
    fd.set("source", window.location.pathname);
    fd.delete("photos");
    uploads.forEach((u) => fd.append("photos", u.file, u.file.name));
    try {
      const res = await fetch("/api/leads", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setServerMessage(json.message ?? "Something went wrong sending your request.");
        setStatus("error");
        return;
      }
      track("generate_lead", { form: mode, service: data.service });
      setServerMessage(json.message ?? "");
      setStatus("sent");
      formRef.current?.reset();
      setUploads([]);
    } catch {
      setServerMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-ink p-8 text-white md:p-10" role="status">
        <CheckCircle2 className="size-10 text-copper-light" aria-hidden />
        <h3 className="mt-5 text-3xl font-bold">{mode === "inspection" ? "Inspection request received" : "Estimate request received"}</h3>
        <p className="mt-3 max-w-lg text-white/70">
          {serverMessage ||
            (mode === "inspection"
              ? "We'll contact you to confirm your appointment time. If you need us sooner, give us a call."
              : "We'll review your details and reach out to schedule a time to measure your roof. If it's urgent, give us a call.")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CallLink location="form_success" className={buttonClass("light")} />
          <Link href="/gallery" className={buttonClass("outline-light")}>Browse projects</Link>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-white/60 underline underline-offset-4 hover:text-white">
          Send another request
        </button>
      </div>
    );
  }

  const fieldProps = (name: string) => ({
    id: id(name),
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(name) + "-err" : undefined,
  });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onBlur={(e) => {
        const el = e.target as unknown as HTMLInputElement;
        // Flag problems when leaving a field that has a value; empty fields are checked on submit.
        if (el.name && el.name !== "company" && el.type !== "checkbox" && el.value) validateField(el.name);
      }}
      onChange={(e) => {
        // Clear an error as soon as it's fixed, so the layout is settled before the user clicks Send.
        const name = (e.target as unknown as HTMLInputElement).name;
        if (name && errors[name]) validateField(name);
      }}
      noValidate className="space-y-5" aria-label={mode === "inspection" ? "Schedule a roof inspection" : "Request a free estimate"}>
      {isPreview && (
        <p className="rounded-xl bg-copper-soft px-4 py-3 text-sm text-copper-dark">
          Preview build: the form validates but does not send. The live site delivers requests by email or webhook.
        </p>
      )}
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel uid={uid} name="name">Full name</FieldLabel>
          <input {...fieldProps("name")} className="field" autoComplete="name" required />
          <FieldError uid={uid} name="name" errors={errors} />
        </div>
        <div>
          <FieldLabel uid={uid} name="phone">Phone</FieldLabel>
          <input {...fieldProps("phone")} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="(706) 555-0123" required />
          <FieldError uid={uid} name="phone" errors={errors} />
        </div>
        <div>
          <FieldLabel uid={uid} name="email">Email</FieldLabel>
          <input {...fieldProps("email")} className="field" type="email" autoComplete="email" required />
          <FieldError uid={uid} name="email" errors={errors} />
        </div>
        <div>
          <FieldLabel uid={uid} name="contactMethod">Best way to reach you</FieldLabel>
          <select {...fieldProps("contactMethod")} className="field" defaultValue="phone">
            <option value="phone">Phone call</option>
            <option value="text">Text message</option>
            <option value="email">Email</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
        <div>
          <FieldLabel uid={uid} name="address">Property address</FieldLabel>
          <input {...fieldProps("address")} className="field" autoComplete="street-address" placeholder="Street, city" required />
          <FieldError uid={uid} name="address" errors={errors} />
        </div>
        <div>
          <FieldLabel uid={uid} name="zip">ZIP</FieldLabel>
          <input {...fieldProps("zip")} className="field" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="30525" required />
          <FieldError uid={uid} name="zip" errors={errors} />
        </div>
      </div>

      {mode === "estimate" ? (
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <FieldLabel uid={uid} name="service">Service needed</FieldLabel>
            <select {...fieldProps("service")} className="field" key={prefill.service ?? "none"} defaultValue={prefill.service && serviceOptions.includes(prefill.service) ? prefill.service : ""} required>
              <option value="" disabled>Choose one</option>
              {serviceOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
            <FieldError uid={uid} name="service" errors={errors} />
          </div>
          <div>
            <FieldLabel uid={uid} name="roofAge" optional>Roof age</FieldLabel>
            <select {...fieldProps("roofAge")} className="field" defaultValue="">
              <option value="">Not sure</option>
              <option>Under 10 years</option>
              <option>10–20 years</option>
              <option>20+ years</option>
            </select>
          </div>
          <div>
            <FieldLabel uid={uid} name="timeline" optional>Timeline</FieldLabel>
            <select {...fieldProps("timeline")} className="field" defaultValue="">
              <option value="">Flexible</option>
              <option>As soon as possible</option>
              <option>Within 1–3 months</option>
              <option>3+ months / planning</option>
            </select>
          </div>
        </div>
      ) : (
        <>
          <input type="hidden" name="service" value="Roof inspection" />
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <FieldLabel uid={uid} name="preferredDate">Preferred date</FieldLabel>
              <input {...fieldProps("preferredDate")} type="date" className="field" min={tomorrowISO()} required />
              <FieldError uid={uid} name="preferredDate" errors={errors} />
            </div>
            <div>
              <FieldLabel uid={uid} name="preferredTime">Time window</FieldLabel>
              <select {...fieldProps("preferredTime")} className="field" defaultValue="" required>
                <option value="" disabled>Choose one</option>
                {timeWindows.map((t) => <option key={t}>{t}</option>)}
              </select>
              <FieldError uid={uid} name="preferredTime" errors={errors} />
            </div>
            <div>
              <FieldLabel uid={uid} name="reason" optional>Reason</FieldLabel>
              <select {...fieldProps("reason")} className="field" defaultValue="">
                <option value="">Choose one</option>
                {inspectionReasons.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <p className="-mt-2 text-xs text-slate">We'll call or text to confirm. Requested times aren't final until confirmed.</p>
        </>
      )}

      {prefill.summary && (
        <div className="rounded-xl bg-mist p-4 text-sm">
          <p className="font-semibold">From the cost estimator</p>
          <p className="mt-1 text-slate">{prefill.summary}</p>
          <input type="hidden" name="estimateSummary" value={prefill.summary} />
        </div>
      )}

      {!compact && (
        <div>
          <FieldLabel uid={uid} name="message" optional>Tell us about your roof</FieldLabel>
          <textarea
            {...fieldProps("message")}
            className="field min-h-28"
            rows={4}
            defaultValue={prefill.note ?? ""}
            key={prefill.note ?? "msg"}
            placeholder="Leaks, storm damage, materials you're considering, gate codes…"
          />
          <FieldError uid={uid} name="message" errors={errors} />
        </div>
      )}

      <div>
        <p className="mb-1.5 text-sm font-medium text-ink">
          Photos <span className="font-normal text-slate">(optional, up to {UPLOAD_LIMITS.maxFiles})</span>
        </p>
        <label
          htmlFor={id("photos")}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); }}
          className={clsx(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-7 text-center transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper",
            dragging ? "border-copper bg-copper-soft" : "border-ink/20 bg-mist/60 hover:border-ink/40",
          )}
        >
          <ImagePlus className="size-6 text-copper" aria-hidden />
          <span className="text-sm font-semibold">Add photos of leaks, damage or your roof</span>
          <span className="text-xs text-slate">Tap to choose or drag photos here. Large photos are resized automatically.</span>
          <input
            id={id("photos")}
            type="file"
            accept={UPLOAD_LIMITS.types.join(",")}
            multiple
            className="sr-only"
            onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }}
          />
        </label>
        {uploadError && <p className="mt-2 text-sm text-danger">{uploadError}</p>}
        {uploads.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-3">
            {uploads.map((u) => (
              <li key={u.id} className="relative size-20 overflow-hidden rounded-xl ring-1 ring-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u.url} alt={`Attached photo ${u.file.name}`} className="size-full object-cover" />
                <button
                  type="button"
                  onClick={() => setUploads((list) => list.filter((x) => x.id !== u.id))}
                  className="absolute right-1 top-1 inline-flex size-6 items-center justify-center rounded-full bg-ink/80 text-white"
                  aria-label={`Remove ${u.file.name}`}
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate">
          <input
            type="checkbox"
            name="consent"
            id={id("consent")}
            value="yes"
            className="mt-0.5 size-4 shrink-0 accent-copper"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? id("consent") + "-err" : undefined}
          />
          <span>
            {site.name} may contact me by phone, text or email about this request. See our{" "}
            <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.
          </span>
        </label>
        <FieldError uid={uid} name="consent" errors={errors} />
      </div>

      {status === "error" && (
        <div className="flex gap-3 rounded-xl bg-danger/8 p-4 text-sm text-danger" role="alert">
          <AlertTriangle className="size-5 shrink-0" aria-hidden />
          <p>
            {serverMessage.includes(site.phone.display) ? serverMessage.split(site.phone.display)[0] : `${serverMessage} You can also call us at `}
            <CallLink location="form_error" icon={false} className="font-semibold underline" />
            {serverMessage.includes(site.phone.display) ? serverMessage.split(site.phone.display).slice(1).join(site.phone.display) : "."}
          </p>
        </div>
      )}
      <button type="submit" disabled={status === "sending"} className={clsx(buttonClass("primary", "lg"), "w-full disabled:opacity-70 sm:w-auto")}>
        {status === "sending" ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</> : mode === "inspection" ? "Request Inspection" : "Get My Free Estimate"}
      </button>
      {Object.keys(errors).length > 0 && status !== "error" && (
        <p className="text-sm text-danger" role="alert">Please fix the highlighted fields above.</p>
      )}
    </form>
  );
}
