"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { Check, ArrowRight } from "lucide-react";
import { materials, colors, ratingLabels, getColor, type Material, type MaterialId } from "@/config/materials";
import { images } from "@/config/images";
import { pricing } from "@/config/pricing";
import { usd } from "@/lib/format";
import { RoofVisualizer, sidingOptions } from "./RoofVisualizer";
import { buttonClass } from "./Button";

export const SELECT_MATERIAL_EVENT = "jr:select-material";

export function RatingBar({ value, tone = "dark" }: { value: number; tone?: "dark" | "light" }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={clsx("h-1.5 w-5 rounded-full", i < value ? "bg-copper" : tone === "light" ? "bg-white/15" : "bg-mist-2")}
        />
      ))}
    </span>
  );
}

export const costTierLabel = (t: number) => "$".repeat(t) + "·".repeat(5 - t);

/** Interactive material + color selector with a live house preview. */
export function MaterialStudio({ initial = "architectural" as MaterialId }) {
  const [materialId, setMaterialId] = useState<MaterialId>(initial);
  const material = materials.find((m) => m.id === materialId)!;
  const [colorId, setColorId] = useState(material.colors[0]);
  const [sidingId, setSidingId] = useState<string>(sidingOptions[0].id);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<MaterialId>).detail;
      if (materials.some((m) => m.id === id)) setMaterialId(id);
    };
    window.addEventListener(SELECT_MATERIAL_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_MATERIAL_EVENT, onSelect);
  }, []);

  // If the chosen color isn't offered for this material, fall back to its first color.
  const activeColorId = material.colors.includes(colorId) ? colorId : material.colors[0];
  const color = getColor(activeColorId) ?? colors[0];
  const siding = sidingOptions.find((s) => s.id === sidingId) ?? sidingOptions[0];
  const price = pricing.perSquare[material.id];

  const estimateHref = `/contact?service=${encodeURIComponent(material.family === "metal" ? (material.id === "standing-seam" ? "Standing seam metal" : "Metal roofing") : "Architectural shingles")}&note=${encodeURIComponent(`Interested in ${material.name}, color: ${color.name}`)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-3xl bg-mist ring-1 ring-ink/5">
          <RoofVisualizer color={color} family={material.family} siding={siding} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Siding color">
          <span className="mr-2 text-sm font-medium text-slate">Siding</span>
          {sidingOptions.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={s.id === sidingId}
              onClick={() => setSidingId(s.id)}
              className={clsx(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition",
                s.id === sidingId ? "bg-ink text-white ring-ink" : "ring-ink/15 hover:ring-ink/40",
              )}
            >
              <span className="size-3.5 rounded-full ring-1 ring-black/10" style={{ background: s.wall }} />
              {s.name.replace(" siding", "")}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate">
          Illustration for comparing colors only. Screen colors vary, so ask Josh to see the real product before you choose.
        </p>
      </div>

      <div className="lg:col-span-5">
        <fieldset>
          <legend className="eyebrow text-copper">1 · Material</legend>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {materials.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={m.id === materialId}
                onClick={() => setMaterialId(m.id)}
                className={clsx(
                  "flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left ring-1 transition",
                  m.id === materialId ? "bg-ink text-white ring-ink" : "bg-white ring-ink/10 hover:ring-ink/30",
                )}
              >
                <span>
                  <span className="block text-sm font-semibold">{m.name}</span>
                  <span className={clsx("block text-xs", m.id === materialId ? "text-white/60" : "text-slate")}>
                    {m.lifespan} · <span className="tabular tracking-widest">{costTierLabel(m.costTier)}</span>
                  </span>
                </span>
                {m.id === materialId && <Check className="size-4 text-copper-light" aria-hidden />}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="eyebrow text-copper">2 · Color</legend>
          <div className="mt-4 flex flex-wrap gap-3" role="radiogroup" aria-label={`${material.name} colors`}>
            {material.colors.map((cid) => {
              const c = getColor(cid)!;
              const active = cid === activeColorId;
              return (
                <button
                  key={cid}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => setColorId(cid)}
                  className={clsx(
                    "relative size-12 rounded-xl ring-offset-2 transition",
                    active ? "ring-2 ring-copper" : "ring-1 ring-ink/10 hover:scale-105",
                  )}
                  style={{ background: `linear-gradient(135deg, ${c.hex} 0 55%, ${c.shade} 55% 100%)` }}
                />
              );
            })}
          </div>
          <p className="mt-3 text-sm font-semibold">{color.name}</p>
        </fieldset>

        <div className="mt-8 rounded-2xl bg-mist p-5">
          <p className="text-sm leading-relaxed text-ink">{material.summary}</p>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-slate">Typical lifespan</dt>
              <dd className="font-semibold">{material.lifespan}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate">Sample installed price</dt>
              <dd className="font-semibold tabular">{price.low === price.high ? `From ${usd(price.low)}` : `${usd(price.low)}–${usd(price.high)}`} /sq</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={estimateHref} className={buttonClass("primary")}>
              Quote this roof <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href={`/services/${material.serviceSlug}`} className={buttonClass("outline")}>
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

const allQuestions = [
  {
    id: "priority",
    q: "What matters most to you?",
    options: [
      { label: "Lowest upfront cost", scores: { architectural: 3, "exposed-metal": 1 } },
      { label: "Best overall value", scores: { architectural: 3, "exposed-metal": 2, designer: 1 } },
      { label: "Longest lifespan", scores: { "standing-seam": 3, "exposed-metal": 2, designer: 1 } },
      { label: "A standout look", scores: { designer: 3, "standing-seam": 3, architectural: 1 } },
    ],
  },
  {
    id: "stay",
    q: "How long will you own this home?",
    options: [
      { label: "Under 5 years", scores: { architectural: 3 } },
      { label: "5 to 15 years", scores: { architectural: 3, designer: 2, "exposed-metal": 2 } },
      { label: "15+ years / forever", scores: { "standing-seam": 3, "exposed-metal": 2, designer: 2 } },
    ],
  },
  {
    id: "style",
    q: "Which best describes your home?",
    options: [
      { label: "Traditional or brick", scores: { architectural: 3, designer: 2 } },
      { label: "Farmhouse or cabin", scores: { "exposed-metal": 3, "standing-seam": 2 } },
      { label: "Modern or lake home", scores: { "standing-seam": 3, architectural: 1 } },
      { label: "Historic or custom", scores: { designer: 3, "standing-seam": 1 } },
    ],
  },
  {
    id: "site",
    q: "What's your home's setting?",
    options: [
      { label: "Heavily wooded / shaded", scores: { "standing-seam": 2, "exposed-metal": 1, architectural: 1 } },
      { label: "Exposed ridge or lakefront", scores: { "standing-seam": 3, designer: 1, architectural: 1 } },
      { label: "In town / neighborhood", scores: { architectural: 2, designer: 1 } },
    ],
  },
] as const;

/** Drop answers that only point to materials that are switched off (see site.features). */
const questions = allQuestions.map((q) => ({
  ...q,
  options: q.options.filter((o) => Object.keys(o.scores).some((k) => materials.some((m) => m.id === k))),
}));

export function RoofFinder() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const done = Object.keys(answers).length === questions.length;

  const ranked = useMemo(() => {
    const totals: Record<string, number> = {};
    questions.forEach((q) => {
      const a = answers[q.id];
      if (a === undefined) return;
      for (const [k, v] of Object.entries(q.options[a].scores)) totals[k] = (totals[k] ?? 0) + (v as number);
    });
    return materials
      .map((m) => ({ m, score: totals[m.id] ?? 0 }))
      .sort((a, b) => b.score - a.score);
  }, [answers]);

  const top = ranked[0]?.m as Material;
  const runner = ranked[1]?.m as Material;

  const showInStudio = (id: MaterialId) => {
    window.dispatchEvent(new CustomEvent(SELECT_MATERIAL_EVENT, { detail: id }));
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="space-y-8 lg:col-span-7">
        {questions.map((q, qi) => (
          <li key={q.id}>
            <p className="font-display text-lg font-semibold text-white">
              <span className="mr-2 text-copper-light tabular">{qi + 1}.</span>
              {q.q}
            </p>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={q.q}>
              {q.options.map((o, oi) => {
                const active = answers[q.id] === oi;
                return (
                  <button
                    key={o.label}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                    className={clsx(
                      "rounded-full px-4 py-2.5 text-sm font-medium transition",
                      active ? "bg-copper text-white" : "bg-white/8 text-white/80 ring-1 ring-white/15 hover:bg-white/15",
                    )}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="lg:col-span-5" aria-live="polite">
        <div className="sticky top-24 overflow-hidden rounded-3xl bg-white text-ink">
          {done && top ? (
            <>
              <div className="relative aspect-[16/9]">
                <Image src={images[top.image].src} alt={images[top.image].alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="eyebrow text-copper">Our suggestion</p>
                <h3 className="mt-2 text-2xl font-bold">{top.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{top.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {top.bestFor.map((b) => (
                    <li key={b} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden />{b}</li>
                  ))}
                </ul>
                {runner && (
                  <p className="mt-4 text-sm text-slate">
                    Also worth a look: <strong className="text-ink">{runner.name}</strong>
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" onClick={() => showInStudio(top.id)} className={buttonClass("primary")}>
                    Preview colors
                  </button>
                  <button type="button" onClick={() => setAnswers({})} className={buttonClass("outline")}>
                    Start over
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="p-6">
              <p className="eyebrow text-copper">Roof finder</p>
              <h3 className="mt-2 text-2xl font-bold">Answer four quick questions</h3>
              <p className="mt-2 text-sm text-slate">
                We'll suggest the material that fits your budget, home and plans. {Object.keys(answers).length} of {questions.length} answered.
              </p>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-mist-2">
                <div className="h-full bg-copper transition-all duration-500" style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

export function MaterialCompare() {
  const [picked, setPicked] = useState<MaterialId[]>(() => materials.slice(-3).map((m) => m.id));
  const cols = picked.map((id) => materials.find((m) => m.id === id)!);

  const setAt = (i: number, id: MaterialId) => setPicked((p) => p.map((x, j) => (j === i ? id : x)));

  return (
    <div className="relative overflow-x-auto rounded-3xl ring-1 ring-ink/10">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <caption className="sr-only">Side-by-side roofing material comparison</caption>
        <thead>
          <tr className="bg-mist">
            <th scope="col" className="w-48 p-5 align-bottom text-xs font-semibold uppercase tracking-wider text-slate">Compare</th>
            {cols.map((m, i) => (
              <th key={i} scope="col" className="p-5 align-bottom">
                <label className="sr-only" htmlFor={`cmp-${i}`}>Material {i + 1}</label>
                <select
                  id={`cmp-${i}`}
                  className="field py-2! text-sm font-semibold"
                  value={m.id}
                  onChange={(e) => setAt(i, e.target.value as MaterialId)}
                >
                  {materials.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          <tr>
            <th scope="row" className="p-5 font-medium text-slate">Typical lifespan</th>
            {cols.map((m, i) => <td key={i} className="p-5 font-semibold">{m.lifespan}</td>)}
          </tr>
          <tr>
            <th scope="row" className="p-5 font-medium text-slate">Sample installed price</th>
            {cols.map((m, i) => (
              <td key={i} className="p-5 font-semibold tabular">
                {pricing.perSquare[m.id].low === pricing.perSquare[m.id].high ? `From ${usd(pricing.perSquare[m.id].low)}` : `${usd(pricing.perSquare[m.id].low)}–${usd(pricing.perSquare[m.id].high)}`}
                <span className="block text-xs font-normal text-slate">per square (100 sq ft)</span>
              </td>
            ))}
          </tr>
          {(Object.keys(ratingLabels) as (keyof typeof ratingLabels)[]).map((k) => (
            <tr key={k}>
              <th scope="row" className="p-5 font-medium text-slate">{ratingLabels[k]}</th>
              {cols.map((m, i) => <td key={i} className="p-5"><RatingBar value={m.ratings[k]} /></td>)}
            </tr>
          ))}
          <tr>
            <th scope="row" className="p-5 align-top font-medium text-slate">Best for</th>
            {cols.map((m, i) => (
              <td key={i} className="p-5 align-top">
                <ul className="space-y-1">{m.bestFor.map((b) => <li key={b}>{b}</li>)}</ul>
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row" className="p-5 align-top font-medium text-slate">Keep in mind</th>
            {cols.map((m, i) => (
              <td key={i} className="p-5 align-top text-slate">
                <ul className="space-y-1">{m.considerations.map((b) => <li key={b}>{b}</li>)}</ul>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
