"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Info } from "lucide-react";
import { materials, type MaterialId } from "@/config/materials";
import { pricing, type PitchKey, type ComplexityKey } from "@/config/pricing";
import { site } from "@/config/site";
import { usd, roundTo, monthlyPayment } from "@/lib/format";
import { track } from "@/lib/analytics";
import { buttonClass } from "./Button";

type Stories = "1" | "1.5" | "2";
const storyFactor: Record<Stories, number> = { "1": 1, "1.5": 1.5, "2": 2 };

function Range({
  id, label, value, min, max, step, onChange, format,
}: {
  id: string; label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; format: (v: number) => string;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-ink">{label}</label>
        <output htmlFor={id} className="font-display text-lg font-semibold tabular">{format(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        className="range mt-3"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--fill" as string]: `${fill}%` }}
      />
    </div>
  );
}

function Segmented<T extends string>({
  label, value, options, onChange, name,
}: {
  label: string; value: T; name: string; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">{label}</legend>
      <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(options.length, 4)}, minmax(0, 1fr))` }}>
        {options.map((o) => (
          <label
            key={o.value}
            className={clsx(
              "relative cursor-pointer rounded-xl px-3 py-2.5 text-center text-sm font-medium ring-1 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper",
              value === o.value ? "bg-ink text-white ring-ink" : "bg-white ring-ink/12 hover:ring-ink/35",
            )}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CostEstimator() {
  const [mode, setMode] = useState<"home" | "roof">("home");
  const [homeSqft, setHomeSqft] = useState(2200);
  const [stories, setStories] = useState<Stories>("2");
  const [roofSquares, setRoofSquares] = useState(28);
  const [material, setMaterial] = useState<MaterialId>("architectural");
  const [pitch, setPitch] = useState<PitchKey>("medium");
  const [complexity, setComplexity] = useState<ComplexityKey>("moderate");
  const [layers, setLayers] = useState<"1" | "2" | "3">("1");
  const [decking, setDecking] = useState(4);
  const [gutterFeet, setGutterFeet] = useState(0);
  const [skylights, setSkylights] = useState(0);
  const [chimneys, setChimneys] = useState(1);

  const touched = useRef(false);
  const result = useMemo(() => {
    const p = pricing.pitch[pitch];
    const c = pricing.complexity[complexity];
    const squares =
      mode === "home"
        ? ((homeSqft / storyFactor[stories]) * pricing.overhangFactor * p.areaFactor * c.factor) / 100
        : roofSquares * c.factor;
    const price = pricing.perSquare[material];
    const lines: { label: string; low: number; high: number }[] = [];
    lines.push({ label: `${materials.find((m) => m.id === material)!.name} installed`, low: squares * price.low, high: squares * price.high });
    if (p.laborPerSquare) lines.push({ label: "Steep-slope labor", low: squares * p.laborPerSquare, high: squares * p.laborPerSquare });
    const extraLayers = Number(layers) - 1;
    if (extraLayers > 0) {
      const v = squares * pricing.extraLayerPerSquare * extraLayers;
      lines.push({ label: `Remove ${extraLayers} extra layer${extraLayers > 1 ? "s" : ""}`, low: v, high: v });
    }
    if (decking > 0) {
      const v = decking * pricing.deckingSheetPrice;
      lines.push({ label: `Decking allowance (${decking} sheets)`, low: v, high: v });
    }
    if (gutterFeet > 0) lines.push({ label: `Seamless gutters (${gutterFeet} ft)`, low: gutterFeet * pricing.extras.gutterPerFoot.low, high: gutterFeet * pricing.extras.gutterPerFoot.high });
    if (skylights > 0) lines.push({ label: `Skylights (${skylights})`, low: skylights * pricing.extras.skylight.low, high: skylights * pricing.extras.skylight.high });
    if (chimneys > 0) lines.push({ label: `Chimney flashing (${chimneys})`, low: chimneys * pricing.extras.chimney.low, high: chimneys * pricing.extras.chimney.high });
    const low = Math.max(pricing.minimumJob, roundTo(lines.reduce((s, l) => s + l.low, 0), 100));
    const high = Math.max(pricing.minimumJob, roundTo(lines.reduce((s, l) => s + l.high, 0), 100));
    return { squares, lines, low, high };
  }, [mode, homeSqft, stories, roofSquares, material, pitch, complexity, layers, decking, gutterFeet, skylights, chimneys]);

  useEffect(() => {
    if (!touched.current) return;
    const t = setTimeout(() => track("estimator_complete", { material, low: result.low, high: result.high }), 1500);
    return () => clearTimeout(t);
  }, [result, material]);

  const touch = <T,>(fn: (v: T) => void) => (v: T) => {
    touched.current = true;
    fn(v);
  };

  const mid = (result.low + result.high) / 2;
  const months = 120;
  const monthly = monthlyPayment(mid, site.financing.exampleApr, months);
  const matName = materials.find((m) => m.id === material)!.name;
  const summary = `Estimator: ${matName}, ~${result.squares.toFixed(1)} squares, ${pricing.pitch[pitch].label.split(" (")[0]} pitch, ${pricing.complexity[complexity].label.split(" (")[0]} roof, ${layers} layer(s). Sample range ${usd(result.low)}–${usd(result.high)}.`;
  const serviceFor: Record<MaterialId, string> = {
    "three-tab": "Roof replacement",
    architectural: "Architectural shingles",
    designer: "Architectural shingles",
    "exposed-metal": "Metal roofing",
    "standing-seam": "Standing seam metal",
  };
  const href = `/contact?service=${encodeURIComponent(serviceFor[material])}&summary=${encodeURIComponent(summary)}`;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-9 lg:col-span-7">
        <Segmented
          name="mode"
          label="How should we size your roof?"
          value={mode}
          onChange={touch(setMode)}
          options={[{ value: "home", label: "From my home's size" }, { value: "roof", label: "I know my roof size" }]}
        />
        {mode === "home" ? (
          <div className="grid gap-8 sm:grid-cols-2">
            <Range id="sqft" label="Heated square footage" value={homeSqft} min={800} max={6000} step={50} onChange={touch(setHomeSqft)} format={(v) => `${v.toLocaleString()} sq ft`} />
            <Segmented name="stories" label="Stories" value={stories} onChange={touch(setStories)} options={[{ value: "1", label: "1" }, { value: "1.5", label: "1½" }, { value: "2", label: "2+" }]} />
          </div>
        ) : (
          <Range id="squares" label="Roof size in squares (1 square = 100 sq ft)" value={roofSquares} min={8} max={90} step={1} onChange={touch(setRoofSquares)} format={(v) => `${v} squares`} />
        )}

        <fieldset>
          <legend className="text-sm font-medium text-ink">Roofing material</legend>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {materials.map((m) => (
              <label
                key={m.id}
                className={clsx(
                  "relative flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper",
                  material === m.id ? "bg-ink text-white ring-ink" : "bg-white ring-ink/12 hover:ring-ink/35",
                )}
              >
                <input type="radio" name="material" className="sr-only" checked={material === m.id} onChange={() => touch(setMaterial)(m.id)} />
                <span className="text-sm font-semibold">{m.name}</span>
                <span className={clsx("text-xs tabular", material === m.id ? "text-white/60" : "text-slate")}>
                  {usd(pricing.perSquare[m.id].low)}+/sq
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="pitch" className="text-sm font-medium text-ink">Roof pitch</label>
            <select id="pitch" className="field mt-3" value={pitch} onChange={(e) => touch(setPitch)(e.target.value as PitchKey)}>
              {Object.entries(pricing.pitch).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="complexity" className="text-sm font-medium text-ink">Roof shape</label>
            <select id="complexity" className="field mt-3" value={complexity} onChange={(e) => touch(setComplexity)(e.target.value as ComplexityKey)}>
              {Object.entries(pricing.complexity).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
        </div>

        <Segmented name="layers" label="Existing shingle layers to remove" value={layers} onChange={touch(setLayers)} options={[{ value: "1", label: "1 layer" }, { value: "2", label: "2 layers" }, { value: "3", label: "3 layers" }]} />

        <details className="group rounded-2xl bg-mist p-5 open:pb-7">
          <summary className="cursor-pointer list-none text-sm font-semibold text-ink marker:hidden">
            <span className="inline-flex items-center gap-2">Decking, gutters and extras <span className="text-slate transition group-open:rotate-45">+</span></span>
          </summary>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <Range id="decking" label="Decking to replace" value={decking} min={0} max={40} step={1} onChange={touch(setDecking)} format={(v) => `${v} sheets`} />
            <Range id="gutters" label="New seamless gutters" value={gutterFeet} min={0} max={400} step={10} onChange={touch(setGutterFeet)} format={(v) => (v ? `${v} ft` : "None")} />
            <Range id="skylights" label="Skylights" value={skylights} min={0} max={6} step={1} onChange={touch(setSkylights)} format={(v) => String(v)} />
            <Range id="chimneys" label="Chimneys" value={chimneys} min={0} max={4} step={1} onChange={touch(setChimneys)} format={(v) => String(v)} />
          </div>
        </details>
      </div>

      <aside className="lg:col-span-5" aria-live="polite" aria-label="Estimated cost">
        <div className="sticky top-24 overflow-hidden rounded-3xl bg-ink text-white">
          <div className="courses p-7 md:p-8">
            <p className="eyebrow text-copper-light">Sample price range</p>
            <p className="display mt-4 text-[clamp(2.2rem,5vw,3.3rem)] tabular">
              {usd(result.low)}
              <span className="text-white/40"> – </span>
              <br className="sm:hidden" />
              {usd(result.high)}
            </p>
            <p className="mt-3 text-sm text-white/60 tabular">
              About {result.squares.toFixed(1)} squares ({Math.round(result.squares * 100).toLocaleString()} sq ft of roof) including waste
            </p>
            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
              {result.lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4">
                  <span className="text-white/70">{l.label}</span>
                  <span className="shrink-0 tabular">{l.low === l.high ? usd(roundTo(l.low, 10)) : `${usd(roundTo(l.low, 10))}–${usd(roundTo(l.high, 10))}`}</span>
                </li>
              ))}
            </ul>
            {site.features.financing && (
            <div className="mt-6 rounded-2xl bg-white/6 p-4 text-sm ring-1 ring-white/10">
              <p className="text-white/60">Example financing</p>
              <p className="mt-1 text-lg font-semibold tabular">
                ~{usd(monthly)}/mo <span className="text-sm font-normal text-white/60">for {months / 12} years at {site.financing.exampleApr}% APR</span>
              </p>
              <Link href="/financing" className="mt-2 inline-block text-copper-light underline underline-offset-4 hover:text-white">
                Explore financing
              </Link>
            </div>
            )}
            <Link href={href} className={clsx(buttonClass("primary", "lg"), "mt-7 w-full")}>
              Get my exact price <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-5 flex gap-2 text-xs leading-relaxed text-white/50">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              Sample pricing for planning only, not a quote. Your real estimate is based on seeing your roof, the condition of the decking, and the materials you choose.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
