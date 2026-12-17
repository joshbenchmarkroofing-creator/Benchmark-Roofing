import { site, visible, showPlaceholder } from "@/config/site";
import { PlaceholderTag } from "./PlaceholderTag";

/** Quick facts, shown inside the reviews/reputation section on the home page. */
export function StatsRow({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const stats = visible(site.stats).slice(0, 4);
  return (
    <div className="container-x mt-14">
      <ul className={`grid grid-cols-2 gap-y-6 border-t pt-10 ${dark ? "border-white/10" : "border-ink/10"} sm:grid-cols-3 lg:grid-cols-4`}>
        {stats.map((s) => (
          <li key={s.label} className="pr-4">
            <p className={`display whitespace-nowrap text-[clamp(1.7rem,3vw,2.6rem)] tabular ${dark ? "text-white" : "text-ink"}`}>{s.value}</p>
            <p className={`mt-1 text-sm ${dark ? "text-white/60" : "text-slate"}`}>{s.label}</p>
            {showPlaceholder(s.placeholder) && <PlaceholderTag className="mt-2" label="Confirm" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
