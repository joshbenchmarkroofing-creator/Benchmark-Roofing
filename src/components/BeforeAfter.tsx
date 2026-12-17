"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { images, type ImageKey } from "@/config/images";

/** Drag, click or use arrow keys to compare before and after photos. */
export function BeforeAfter({ before, after, label, aspect = "aspect-[4/3]", beforeLabel = "Before", afterLabel = "After" }: { before: ImageKey; after: ImageKey; label: string; aspect?: string; beforeLabel?: string; afterLabel?: string }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  }, []);

  const b = images[before];
  const a = images[after];
  return (
    <div
      ref={box}
      className={`relative ${aspect} w-full max-w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl bg-ink-2`}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={a.src} alt={`${afterLabel}: ${a.alt}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={b.src} alt={`${beforeLabel}: ${b.alt}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" draggable={false} />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-copper px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgb(0_0_0/0.4)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-xl">
          <MoveHorizontal className="size-5" aria-hidden />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()}: ${label}`}
        aria-valuetext={`${Math.round(pos)}% ${beforeLabel.toLowerCase()}`}
      />
    </div>
  );
}
