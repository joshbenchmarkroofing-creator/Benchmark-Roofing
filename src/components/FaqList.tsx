import { Plus } from "lucide-react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="size-5 shrink-0 text-copper transition duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-slate">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
