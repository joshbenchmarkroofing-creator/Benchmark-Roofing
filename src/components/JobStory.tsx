"use client";
import { useRef, useState } from "react";
import clsx from "clsx";
import { jobStory } from "@/config/content";
import { Img } from "./Img";

/**
 * Click-through walkthrough of a roof replacement: pick a stage, the photo and
 * caption change. Replaces the old before/after slider, which needed true
 * same-house photo pairs to make sense.
 */
export function JobStory({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = jobStory[active];

  const onKey = (e: React.KeyboardEvent) => {
    const n = jobStory.length;
    const next = e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Stages of a roof replacement" className="grid grid-cols-3 gap-2 sm:grid-cols-5" onKeyDown={onKey}>
        {jobStory.map((st, i) => (
          <button
            key={st.stage}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`story-tab-${i}`}
            aria-selected={i === active}
            aria-controls="story-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={clsx(
              "group relative overflow-hidden rounded-xl px-4 py-3 text-left ring-1 transition",
              i === active
                ? "bg-ink text-white ring-ink"
                : tone === "dark" ? "bg-white/5 text-white/80 ring-white/15 hover:ring-white/40" : "bg-white text-ink ring-ink/10 hover:ring-ink/30",
            )}
          >
            <span className={clsx("block font-display text-xs font-bold tabular", i === active ? "text-copper-light" : "text-copper")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="mt-0.5 block font-semibold">{st.stage}</span>
            <span className={clsx("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-copper transition-transform duration-500", i <= active ? "scale-x-100" : "scale-x-0")} aria-hidden />
          </button>
        ))}
      </div>

      <div id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${active}`} className="relative mt-4 aspect-[4/5] overflow-hidden rounded-3xl bg-ink sm:aspect-[16/10]">
        {jobStory.map((st, i) => (
          <div key={st.stage} className={clsx("absolute inset-0 transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")} aria-hidden={i !== active}>
            <Img name={st.image} sizes="(min-width:1024px) 60vw, 100vw" className={st.position} />
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent p-6 pt-20 text-white md:p-8 md:pt-24">
          <p className="eyebrow text-copper-light">
            Step {active + 1} of {jobStory.length} · {s.real ? "Benchmark Roofing job" : "Sample photo"}
          </p>
          <h3 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h3>
          <p className="mt-2 max-w-xl text-white/80">{s.body}</p>
        </div>
        <div className="absolute right-4 top-4 flex gap-2">
          <button type="button" onClick={() => setActive((active - 1 + jobStory.length) % jobStory.length)} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white" aria-label="Previous step">←</button>
          <button type="button" onClick={() => setActive((active + 1) % jobStory.length)} className="grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white" aria-label="Next step">→</button>
        </div>
      </div>
    </div>
  );
}
