"use client";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";

/**
 * Scroll-driven illustration of a roof replacement. While the section is pinned,
 * scrolling plays the job: old shingles come off, bad decking is swapped,
 * underlayment goes down, new shingles go on, then the layers separate into an
 * exploded view. Pure SVG, no images. With prefers-reduced-motion it shows a
 * static diagram whose stages can be picked by tapping.
 */

const stages = [
  { title: "Tear-off", end: 0.18, body: "The old shingles and underlayment come off, all the way down to the wood deck." },
  { title: "Deck check", end: 0.32, body: "With the deck bare, we can see the wood underneath. Soft or rotted sheets get marked for replacement." },
  { title: "New decking", end: 0.44, body: "Damaged sheets are cut out and replaced, so the new roof is fastened to solid wood." },
  { title: "Underlayment", end: 0.6, body: "Drip edge at the eaves, ice and water shield along the edge, then underlayment over the whole deck." },
  { title: "New shingles", end: 0.86, body: "Architectural shingles go on course by course from the eave up, finished with ridge cap." },
  { title: "Every layer", end: 1, body: "The finished roof, layer by layer. Each one has a job in keeping water out of your home." },
];

// Roof plane: local u (0..400 along the eave) and v (0..100 up the slope) mapped to the screen.
const M = "matrix(1 0 0.5 -1.39 40 430)";
const toScreen = (u: number, v: number) => ({ x: 40 + u + 0.5 * v, y: 430 - 1.39 * v });
const VB = { x: 0, y: 110, w: 700, h: 470 };
const GAP = 44; // exploded spacing between layers
const LABEL_X = 552; // label column, clear of the gable wall

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const ROWS = 12;
const EXPO = 100 / ROWS;

const deckRows = [0, 1, 2, 3].map((r) => {
  const off = r % 2 ? -42 : 0;
  const xs: number[] = [];
  for (let x = off - 84; x < 420; x += 84) xs.push(x);
  return { r, xs };
});
const rotten = [
  { r: 1, x: 126 },
  { r: 2, x: 252 },
];

export function RoofExplode() {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (s: string) => `rx${raw}${s}`;
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [picked, setPicked] = useState(stages.length - 1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    if (!el) return;
    let frame = 0;
    let last = -1;
    const measure = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const next = run > 0 ? clamp(-r.top / run) : 0;
      if (Math.abs(next - last) > 0.0004) {
        last = next;
        setP(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    let active = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !active) {
        active = true;
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        measure();
      } else if (!e.isIntersecting && active) {
        active = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        measure();
      }
    });
    io.observe(el);
    measure();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const pinned = !reduced && p > 0 && p < 1;
  useEffect(() => {
    document.documentElement.classList.toggle("rx-pinned", pinned);
    return () => document.documentElement.classList.remove("rx-pinned");
  }, [pinned]);

  const prog = reduced ? stages[picked].end : p;
  const stageIdx = Math.max(0, stages.findIndex((s) => prog <= s.end + 1e-6));

  const goTo = (i: number) => {
    if (reduced) return setPicked(i);
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const start = i === 0 ? 0 : stages[i - 1].end;
    const target = start + (stages[i].end - start) * 0.85;
    window.scrollTo({ top: top + target * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  // ---- animation values ----
  const tear = (row: number) => ease(seg(prog, 0.01 + (ROWS - 1 - row) * 0.011, 0.07 + (ROWS - 1 - row) * 0.011));
  const highlight = seg(prog, 0.19, 0.23) * (1 - seg(prog, 0.27, 0.3));
  const rotOut = ease(seg(prog, 0.26, 0.31));
  const newDeck = (i: number) => ease(seg(prog, 0.33 + i * 0.03, 0.4 + i * 0.03));
  const drip = ease(seg(prog, 0.44, 0.47));
  const iceW = ease(seg(prog, 0.46, 0.51));
  const under = (i: number) => ease(seg(prog, 0.5 + i * 0.03, 0.55 + i * 0.03));
  const shingle = (row: number) => ease(seg(prog, 0.6 + row * 0.017, 0.65 + row * 0.017));
  const ridge = ease(seg(prog, 0.82, 0.86));
  const ex = ease(seg(prog, 0.87, 0.97));
  const lift = (k: number) => `translate(0 ${-GAP * k * ex})`;

  const layers = [
    { k: 3.7, v: 101, label: "Ridge cap", short: "Ridge cap" },
    { k: 3, v: 55, label: "Architectural shingles", short: "Shingles" },
    { k: 2, v: 55, label: "Underlayment", short: "Underlayment" },
    { k: 1, v: 15, label: "Ice & water shield + drip edge", short: "Ice & water" },
    { k: 0, v: 3, label: "Solid decking", short: "Decking" },
  ];

  const svg = (
    <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <clipPath id={id("plane")} clipPathUnits="userSpaceOnUse">
          <rect x={-12} y={-6} width={424} height={110} />
        </clipPath>
        <pattern id={id("old")} width={36} height={200} patternUnits="userSpaceOnUse">
          <rect width={36} height={200} fill="#6f655a" />
          <rect x={3} y={1.5} width={7} height={3} fill="#7d7266" />
          <rect x={20} y={2} width={9} height={4} fill="#5f574e" />
          <rect x={11.6} width={0.9} height={4.5} fill="#2b2622" />
          <rect x={23.6} width={0.9} height={4.5} fill="#2b2622" />
          <rect x={35.4} width={0.9} height={4.5} fill="#2b2622" />
          <rect width={36} height={1.1} fill="#2b2622" opacity={0.55} />
        </pattern>
        <pattern id={id("new")} width={60} height={200} patternUnits="userSpaceOnUse">
          {[
            [0, 9, "#3a4046"],
            [9, 8, "#2e3338"],
            [17, 7, "#454c53"],
            [24, 12, "#34393f"],
            [36, 6, "#2a2f34"],
            [42, 11, "#3f454b"],
            [53, 7, "#31363b"],
          ].map(([x, w, c]) => (
            <rect key={x as number} x={x as number} width={w as number} height={200} fill={c as string} />
          ))}
          {[4, 20, 38, 47].map((x) => (
            <rect key={x} x={x} y={0} width={5} height={3.4} fill="#1d2125" opacity={0.75} />
          ))}
          <rect width={60} height={1.3} fill="#0d0f11" opacity={0.7} />
        </pattern>
      </defs>

      {/* ground */}
      <ellipse cx={300} cy={566} rx={300} ry={16} fill="#000" opacity={0.25} />

      {/* walls */}
      <polygon points="440,560 540,502 540,372 440,430" fill="#c9d0d4" />
      <polygon points="440,430 540,372 490,291" fill="#bcc4c9" />
      <polygon points="476,382 500,368 500,352 476,366" fill="#4b545b" />
      <rect x={40} y={430} width={400} height={130} fill="#e6eaec" />
      {[446, 462, 478, 494, 510, 526, 542].map((y) => (
        <line key={y} x1={40} x2={440} y1={y} y2={y} stroke="#c7ced2" strokeWidth={1} />
      ))}
      {[90, 330].map((x) => (
        <g key={x}>
          <rect x={x} y={460} width={52} height={60} fill="#fff" />
          <rect x={x + 5} y={465} width={42} height={50} fill="#2c3238" />
          <line x1={x + 26} x2={x + 26} y1={465} y2={515} stroke="#fff" strokeWidth={3} />
          <line x1={x + 5} x2={x + 47} y1={490} y2={490} stroke="#fff" strokeWidth={3} />
        </g>
      ))}
      <rect x={212} y={468} width={46} height={92} fill="#9c5a26" />
      <circle cx={250} cy={516} r={2.5} fill="#f5ebe2" />
      <rect x={28} y={430} width={424} height={8} fill="#f6f7f8" />

      {/* attic + rafters (seen through holes in the deck) */}
      <g transform={M} clipPath={`url(#${id("plane")})`}>
        <rect x={-12} y={-6} width={424} height={110} fill="#15181b" />
        {Array.from({ length: 26 }, (_, i) => (
          <rect key={i} x={i * 16} y={-6} width={3.5} height={110} fill="#8a6a45" />
        ))}
      </g>

      {/* DECKING */}
      <g transform={M} clipPath={`url(#${id("plane")})`}>
        {deckRows.map(({ r, xs }) =>
          xs.map((x) => {
            if (rotten.some((s) => s.r === r && s.x === x)) return null;
            return (
              <g key={`${r}-${x}`}>
                <rect x={x} y={r * 25} width={84} height={25} fill="#c9a26b" stroke="#8d6c43" strokeWidth={0.7} />
                <path d={`M${x + 6} ${r * 25 + 7}h40M${x + 30} ${r * 25 + 15}h46M${x + 10} ${r * 25 + 20}h30`} stroke="#b48d58" strokeWidth={0.6} />
              </g>
            );
          }),
        )}
      </g>
      {rotten.map((s, i) => {
        const t = newDeck(i);
        return (
          <g key={`new${i}`} transform={`translate(0 ${-70 * (1 - t)})`} opacity={t}>
            <g transform={M}>
              <rect x={s.x} y={s.r * 25} width={84} height={25} fill="#e6c38a" stroke="#a88152" strokeWidth={0.7} />
              <path d={`M${s.x + 8} ${s.r * 25 + 8}h44M${s.x + 26} ${s.r * 25 + 17}h50`} stroke="#d2ac72" strokeWidth={0.6} />
            </g>
          </g>
        );
      })}
      {rotten.map((s, i) => (
        <g key={`rot${i}`} transform={`translate(0 ${-60 * rotOut})`} opacity={1 - rotOut}>
          <g transform={M}>
            <rect x={s.x} y={s.r * 25} width={84} height={25} fill="#6e4f33" stroke="#4a3320" strokeWidth={0.7} />
            <ellipse cx={s.x + 30} cy={s.r * 25 + 12} rx={16} ry={6} fill="#3b2a1b" opacity={0.8} />
            <ellipse cx={s.x + 62} cy={s.r * 25 + 16} rx={9} ry={4} fill="#3b2a1b" opacity={0.7} />
            <rect
              x={s.x + 1.5}
              y={s.r * 25 + 1.5}
              width={81}
              height={22}
              fill="none"
              stroke="#e0533f"
              strokeWidth={2}
              strokeDasharray="5 3"
              opacity={highlight}
            />
          </g>
        </g>
      ))}

      {/* DRIP EDGE + ICE & WATER (layer 1) */}
      <g transform={lift(1)}>
        <g transform={M} opacity={drip}>
          <rect x={-12} y={-6} width={424} height={3.5} fill="#b9c1c6" />
        </g>
        <g transform={M}>
          <rect x={-12} y={-3} width={424 * iceW} height={23} fill="#24292e" />
          <rect x={-12} y={16} width={424 * iceW} height={0.8} fill="#d99559" opacity={0.5} />
        </g>
      </g>

      {/* UNDERLAYMENT (layer 2) */}
      <g transform={lift(2)}>
        <g transform={M}>
          {[18, 46, 74].map((y, i) => {
            const w = 424 * under(i);
            return (
              <g key={y}>
                <rect x={-12} y={y} width={w} height={y === 74 ? 30 : 30} fill="#d7dde0" stroke="#aeb7bc" strokeWidth={0.5} />
                {[8, 16, 24].map((d) => (
                  <rect key={d} x={-12} y={y + d} width={w} height={0.5} fill="#9c5a26" opacity={0.35} />
                ))}
              </g>
            );
          })}
        </g>
      </g>

      {/* NEW SHINGLES (layer 3) */}
      <g transform={lift(3)}>
        {Array.from({ length: ROWS }, (_, row) => {
          const t = shingle(row);
          if (t <= 0) return null;
          const y = row * EXPO;
          return (
            <g key={row} transform={`translate(0 ${-46 * (1 - t)})`} opacity={t}>
              <g transform={M}>
                <rect
                  x={-12}
                  y={y - (row === 0 ? 4 : 0)}
                  width={424}
                  height={Math.min(EXPO * 2, 102 - y) + (row === 0 ? 4 : 0)}
                  fill={`url(#${id("new")})`}
                  transform={row % 2 ? "translate(-23 0)" : undefined}
                />
              </g>
            </g>
          );
        })}
      </g>

      {/* RIDGE CAP (layer 3.7) */}
      <g transform={lift(3.7)} opacity={ridge}>
        <g transform={`translate(0 ${-30 * (1 - ridge)})`}>
          <g transform={M}>
            <rect x={-12} y={97} width={424} height={7} fill="#2a2f34" />
            {Array.from({ length: 36 }, (_, i) => (
              <rect key={i} x={-12 + i * 12} y={97} width={0.9} height={7} fill="#121518" />
            ))}
          </g>
        </g>
      </g>

      {/* OLD SHINGLES (torn off from the ridge down) */}
      {Array.from({ length: ROWS }, (_, row) => {
        const t = tear(row);
        if (t >= 1) return null;
        const y = row * EXPO;
        return (
          <g key={`o${row}`} transform={`translate(${-14 * t} ${-70 * t})`} opacity={1 - t}>
            <g transform={M}>
              <rect
                x={-12}
                y={y - (row === 0 ? 5 : 0)}
                width={424}
                height={Math.min(EXPO * 2, 103 - y) + (row === 0 ? 5 : 0)}
                fill={`url(#${id("old")})`}
                transform={row % 2 ? "translate(-18 0)" : undefined}
              />
              {row % 3 === 1 && <rect x={70 + row * 23} y={y} width={12} height={4} fill="#3a332c" />}
            </g>
          </g>
        );
      })}

      {/* leader ticks for exploded labels */}
      {layers.map((l) => {
        const a = toScreen(412, l.v);
        const y = a.y - GAP * l.k * ex;
        return <line key={l.label} x1={a.x + 4} x2={LABEL_X - 4} y1={y} y2={y} stroke="#d99559" strokeWidth={1.5} opacity={ex} />;
      })}
    </svg>
  );

  const labels = layers.map((l) => {
    const a = toScreen(412, l.v);
    const x = ((LABEL_X - VB.x) / VB.w) * 100;
    const y = ((a.y - GAP * l.k * ex - VB.y) / VB.h) * 100;
    return (
      <span
        key={l.label}
        className="absolute -translate-y-1/2 whitespace-nowrap text-[11px] font-semibold leading-tight text-white sm:text-sm"
        style={{ left: `${x}%`, top: `${y}%`, opacity: ex }}
      >
        <span className="sm:hidden">{l.short}</span>
        <span className="hidden sm:inline">{l.label}</span>
      </span>
    );
  });

  const art = (
    <div className="relative mx-auto aspect-[700/470] w-full max-w-[min(100%,calc((100svh-15rem)*700/470))] lg:max-w-[min(100%,calc((100svh-8rem)*700/470))]">
      {svg}
      {labels}
    </div>
  );

  const stepList = (
    <ol className="mt-8 hidden gap-1 lg:grid">
      {stages.map((s, i) => (
        <li key={s.title}>
          <button
            type="button"
            onClick={() => goTo(i)}
            aria-current={i === stageIdx ? "step" : undefined}
            className={clsx(
              "w-full rounded-xl px-4 py-3 text-left transition-colors",
              i === stageIdx ? "bg-white/10" : "hover:bg-white/5",
            )}
          >
            <span className="flex items-baseline gap-3">
              <span className={clsx("font-display text-xs font-bold tabular", i <= stageIdx ? "text-copper-light" : "text-white/35")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={clsx("font-semibold", i === stageIdx ? "text-white" : "text-white/55")}>{s.title}</span>
            </span>
            <span
              className={clsx(
                "grid transition-[grid-template-rows] duration-300",
                i === stageIdx ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <span className="overflow-hidden pl-8 text-sm leading-relaxed text-white/65">
                <span className="block pt-1">{s.body}</span>
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );

  const mobileCaption = (
    <div className="lg:hidden">
      <div className="flex gap-1.5">
        {stages.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${i + 1}. ${s.title}`}
            className="flex h-6 flex-1 items-center"
          >
            <span className={clsx("h-1 w-full rounded-full transition-colors", i <= stageIdx ? "bg-copper-light" : "bg-white/15")} />
          </button>
        ))}
      </div>
      <p className="mt-3 font-display text-xs font-bold tabular text-copper-light">
        {String(stageIdx + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
      </p>
      <p className="mt-1 text-xl font-bold text-white">{stages[stageIdx].title}</p>
      <p className="mt-1 min-h-[4.5em] text-sm leading-relaxed text-white/70">{stages[stageIdx].body}</p>
    </div>
  );

  const heading = (
    <div>
      <p className="eyebrow text-copper-light">Step 3, up close</p>
      <h2 className="display mt-3 text-[clamp(1.6rem,4vw,3rem)] text-white">
        Watch a roof come off and go back on.
      </h2>
      <p className="mt-3 hidden text-white/60 lg:block">
        {reduced ? "Tap a step to see that stage." : "Keep scrolling to follow a full replacement, from tear-off to the last shingle."}
      </p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="How a roof replacement works, layer by layer"
      className={clsx("relative bg-ink", reduced ? "py-20" : "h-[420vh] lg:h-[460vh]")}
    >
      <div className={clsx(reduced ? "" : "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-4 pt-16")}>
        <div className="container-x grid w-full items-center gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            {heading}
            {stepList}
          </div>
          <div className="lg:col-span-8">
            {art}
            <p className="mt-1 hidden text-right text-[11px] text-white/35 lg:block">Illustration of a typical replacement</p>
          </div>
          {mobileCaption}
        </div>
      </div>
    </section>
  );
}
