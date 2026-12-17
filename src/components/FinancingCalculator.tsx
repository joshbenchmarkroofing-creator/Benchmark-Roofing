"use client";
import { useState } from "react";
import clsx from "clsx";
import { site } from "@/config/site";
import { usd, monthlyPayment } from "@/lib/format";

export function FinancingCalculator() {
  const [amount, setAmount] = useState(16000);
  const [apr, setApr] = useState(site.financing.exampleApr);
  const [term, setTerm] = useState(site.financing.exampleTermsMonths[2] ?? 120);
  const pay = monthlyPayment(amount, apr, term);
  const fill = ((amount - 5000) / (60000 - 5000)) * 100;

  return (
    <div className="grid gap-8 rounded-3xl bg-white p-6 text-ink ring-1 ring-ink/10 md:grid-cols-2 md:p-10">
      <div className="space-y-8">
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="fin-amount" className="text-sm font-medium">Project amount</label>
            <output htmlFor="fin-amount" className="font-display text-lg font-semibold tabular">{usd(amount)}</output>
          </div>
          <input id="fin-amount" type="range" className="range mt-3" min={5000} max={60000} step={500} value={amount} onChange={(e) => setAmount(Number(e.target.value))} style={{ ["--fill" as string]: `${fill}%` }} />
        </div>
        <fieldset>
          <legend className="text-sm font-medium">Term</legend>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {site.financing.exampleTermsMonths.map((m) => (
              <label key={m} className={clsx("relative cursor-pointer rounded-xl py-2.5 text-center text-sm font-semibold ring-1 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper", term === m ? "bg-ink text-white ring-ink" : "ring-ink/12 hover:ring-ink/35")}>
                <input type="radio" name="fin-term" className="sr-only" checked={term === m} onChange={() => setTerm(m)} />
                {m / 12} yr
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="fin-apr" className="text-sm font-medium">Example APR (%)</label>
          <input id="fin-apr" type="number" min={0} max={36} step={0.01} className="field mt-3 tabular" value={apr} onChange={(e) => setApr(Math.min(36, Math.max(0, Number(e.target.value) || 0)))} />
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-ink p-7 text-white">
        <div>
          <p className="eyebrow text-copper-light">Estimated monthly payment</p>
          <p className="display mt-4 text-6xl tabular" aria-live="polite">{usd(pay)}</p>
          <p className="mt-3 text-sm text-white/60 tabular">
            {usd(amount)} over {term} months at {apr}% APR · total of payments {usd(pay * term)}
          </p>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-white/50">{site.financing.disclosure}</p>
      </div>
    </div>
  );
}
