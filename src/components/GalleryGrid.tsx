"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { images } from "@/config/images";
import { projects, galleryCategories, type GalleryCategory } from "@/config/content";

type Filter = "All" | GalleryCategory;

export function GalleryGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = useMemo(() => {
    const l = filter === "All" ? projects : projects.filter((p) => p.category === filter);
    return limit ? l.slice(0, limit) : l;
  }, [filter, limit]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  const current = open !== null ? list[open] : null;
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {(["All", ...galleryCategories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              filter === f ? "bg-ink text-white" : "bg-mist text-ink hover:bg-mist-2",
            )}
          >
            {f} <span className={clsx("ml-1 tabular", filter === f ? "text-white/60" : "text-slate")}>{counts[f] ?? 0}</span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {list.map((p, i) => {
          const img = images[p.image];
          return (
            <li key={p.title} className={clsx(i % 5 === 0 && !limit && "lg:row-span-1")}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist text-left"
                aria-label={`View larger photo: ${p.title}, ${p.location}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 ease-out-expo group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="eyebrow text-[0.65rem] text-copper-light">{p.category} · {p.location}</span>
                  <span className="mt-1 block font-display text-lg font-semibold">{p.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(92vw,1100px)] max-w-none bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
        aria-label={current ? current.title : "Project photo"}
      >
        {current && (
          <figure className="relative">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-ink">
              <Image src={images[current.image].src} alt={images[current.image].alt} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
              <span>
                <span className="block font-display text-xl font-semibold">{current.title}</span>
                <span className="text-sm text-white/60">{current.category} · {current.location}, GA · Demonstration photo</span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous photo"><ChevronLeft className="size-5" /></button>
                <button type="button" onClick={() => step(1)} className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Next photo"><ChevronRight className="size-5" /></button>
              </span>
            </figcaption>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute -top-3 right-0 inline-flex size-11 -translate-y-full items-center justify-center rounded-full bg-white text-ink"
              aria-label="Close photo"
              autoFocus
            >
              <X className="size-5" />
            </button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
