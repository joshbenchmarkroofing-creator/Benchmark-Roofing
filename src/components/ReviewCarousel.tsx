"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews, reviewsAreSamples } from "@/config/content";

export function ReviewCarousel({ tone = "light" }: { tone?: "light" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const n = reviews.length;
    const next = ((i % n) + n) % n;
    const child = el.children[next] as HTMLElement | undefined;
    if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const w = (el.children[0] as HTMLElement)?.offsetWidth || 1;
      setIndex(Math.round(el.scrollLeft / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(index + 1), 7000);
    return () => clearInterval(t);
  }, [index, paused, go]);

  const dark = tone === "dark";
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={ref}
        className="snap-row auto-cols-[100%] gap-0"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
        }}
      >
        {reviews.map((r, i) => (
          <figure
            key={i}
            className="px-0.5"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
          >
            <div className={clsx("flex items-center gap-1", dark ? "text-copper-light" : "text-copper")} aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className={clsx("size-5", s < r.rating ? "fill-current" : "opacity-30")} aria-hidden />
              ))}
              {reviewsAreSamples && (
                <span className="ml-3 rounded-full border border-dashed border-copper/60 px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider">
                  Sample review
                </span>
              )}
            </div>
            <blockquote
              className={clsx(
                "mt-6 font-display text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-snug tracking-[-0.015em]",
                dark ? "text-white" : "text-ink",
              )}
            >
              “{r.text}”
            </blockquote>
            <figcaption className={clsx("mt-6 text-sm", dark ? "text-white/60" : "text-slate")}>
              <span className={clsx("font-semibold", dark ? "text-white" : "text-ink")}>{r.name}</span> · {r.location} · {r.project}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          className={clsx("inline-flex size-11 items-center justify-center rounded-full ring-1 transition", dark ? "text-white ring-white/25 hover:bg-white hover:text-ink" : "ring-ink/15 hover:bg-ink hover:text-white")}
          aria-label="Previous review"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          className={clsx("inline-flex size-11 items-center justify-center rounded-full ring-1 transition", dark ? "text-white ring-white/25 hover:bg-white hover:text-ink" : "ring-ink/15 hover:bg-ink hover:text-white")}
          aria-label="Next review"
        >
          <ChevronRight className="size-5" />
        </button>
        <span className={clsx("ml-1 text-sm tabular sm:hidden", dark ? "text-white/60" : "text-slate")} aria-live="polite">{index + 1} / {reviews.length}</span>
        <div className="ml-2 hidden flex-wrap gap-2 sm:flex" role="tablist" aria-label="Choose review">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Review ${i + 1}`}
              onClick={() => go(i)}
              className={clsx("h-1.5 rounded-full transition-all", i === index ? "w-8 bg-copper" : dark ? "w-3 bg-white/25" : "w-3 bg-ink/15")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
