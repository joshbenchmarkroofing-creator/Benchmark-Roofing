import { ownBeforeAfter } from "@/config/content";
import { BeforeAfter } from "./BeforeAfter";

/** Drag slider for the company's real before/after job (photos aligned in src/config/images.ts). */
export function BeforeAfterPair() {
  const p = ownBeforeAfter;
  return (
    <div className="mx-auto max-w-5xl">
      <BeforeAfter before={p.before} after={p.after} label={p.title} aspect="aspect-[8/5]" beforeLabel={p.beforeLabel} afterLabel={p.afterLabel} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate">
        <p><span className="font-semibold text-ink">{p.title}</span> · {p.location} · Benchmark Roofing job</p>
        <p>Drag the handle to compare. {p.beforeLabel}: {p.beforeNote.toLowerCase()}.</p>
      </div>
    </div>
  );
}
