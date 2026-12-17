import { ThumbsUp, Star, ArrowUpRight, BadgeCheck } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

/** Public ratings across Google, Facebook and Angi (checked December 15, 2026). */
export function Reputation({ tone = "dark", children }: { tone?: "dark" | "light"; children?: React.ReactNode }) {
  const dark = tone === "dark";
  const r = site.ratings;
  const cards = [
    { icon: Star, big: r.google.rating, label: `Stars on Google from ${r.google.count} reviews`, sub: "Every single review is five stars.", href: r.google.url, link: "Read Google reviews" },
    { icon: ThumbsUp, big: r.facebook.percent, label: `Recommend on Facebook (${r.facebook.count} reviews)`, sub: "Neighbors who follow Benchmark Roofing on Facebook.", href: r.facebook.url, link: "See Facebook" },
    { icon: BadgeCheck, big: r.angi.rating, label: `Stars on Angi from ${r.angi.count} reviews`, sub: "Also rated 5.0 on HomeAdvisor.", href: r.angi.url, link: "View on Angi" },
  ];
  return (
    <section className={dark ? "courses bg-ink py-24 text-white md:py-32" : "bg-mist py-24 md:py-28"}>
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading tone={dark ? "light" : undefined} eyebrow="Reputation" title="Five stars, everywhere you look." lead="Don't just take our word for it. Check Benchmark's record on the sites homeowners use." />
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {cards.map((c) => (
            <li key={c.label} className={dark ? "rounded-3xl bg-white/6 p-8 ring-1 ring-white/10" : "rounded-3xl bg-white p-8 ring-1 ring-ink/5"}>
              <c.icon className={dark ? "size-7 text-copper-light" : "size-7 text-copper"} aria-hidden />
              <p className={`display mt-5 text-5xl ${dark ? "copper-text" : "text-copper"}`}>{c.big}</p>
              <p className="mt-2 font-semibold">{c.label}</p>
              <p className={dark ? "mt-2 text-sm text-white/65" : "mt-2 text-sm text-slate"}>{c.sub}</p>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className={dark ? "mt-6 inline-flex items-center gap-1 text-sm font-semibold text-copper-light hover:text-white" : "mt-6 inline-flex items-center gap-1 text-sm font-semibold text-copper hover:text-copper-dark"}>
                {c.link} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </section>
  );
}
