import clsx from "clsx";

/**
 * Benchmark Roofing mark, redrawn as SVG from the company's logo (three
 * rooflines with a four-pane window) and recolored in copper for this site.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="bm-copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0c08e" />
          <stop offset="0.45" stopColor="#c98447" />
          <stop offset="1" stopColor="#8a4c1f" />
        </linearGradient>
      </defs>
      {/* side rooflines */}
      <path d="M1 24 L16 12 L24 18 L21 20.5 L16 16.5 L5 25.5 Z" fill="#c98447" opacity="0.7" />
      <path d="M63 24 L48 12 L40 18 L43 20.5 L48 16.5 L59 25.5 Z" fill="#c98447" opacity="0.7" />
      {/* main roofline with feet */}
      <path d="M8 30 L32 4 L56 30 L49 30 L49 27 L32 10 L15 27 L15 30 Z" fill="url(#bm-copper)" />
      {/* window */}
      <g fill="currentColor">
        <rect x="27.6" y="17" width="4" height="4" />
        <rect x="32.4" y="17" width="4" height="4" />
        <rect x="27.6" y="21.8" width="4" height="4" />
        <rect x="32.4" y="21.8" width="4" height="4" />
      </g>
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const fg = tone === "light" ? "text-white" : "text-ink";
  return (
    <span className={clsx("inline-flex items-center gap-2.5", fg, className)}>
      <LogoMark className="h-9 w-14 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.2rem] font-extrabold tracking-[-0.01em]" style={{ fontStretch: "118%" }}>
          BENCHMARK
        </span>
        <span className={clsx("eyebrow mt-1 text-[0.6rem]! tracking-[0.42em]!", tone === "light" ? "text-copper-light" : "text-copper")}>Roofing</span>
      </span>
    </span>
  );
}
