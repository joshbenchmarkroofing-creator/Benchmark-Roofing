import { notFound } from "next/navigation";
import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, buttonClass } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { PlaceholderTag } from "@/components/PlaceholderTag";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "Roof Financing Options",
  description:
    "Finance a new roof in North Georgia. See example monthly payments for roof replacement and learn how to apply for financing with Benchmark Roofing.",
  path: "/financing",
});

const steps = [
  { title: "Get your estimate", body: "We inspect your roof and give you a price." },
  { title: "Apply in minutes", body: "A simple application with the lending partner. Many decisions come back quickly." },
  { title: "Choose your plan", body: "Pick the term and payment that fits your budget." },
  { title: "Schedule your roof", body: "Once approved, we put your project on the calendar." },
];

const faqs = [
  { q: "Will applying affect my credit?", a: "That depends on the lender. Some offer a soft-pull prequalification that doesn't affect your score. Check the lender's terms before applying." },
  { q: "Can I pay off early?", a: "Many home improvement loans allow early payoff. Confirm prepayment terms with the lender." },
  { q: "Can I finance repairs as well as replacements?", a: "Minimums vary by lender. Ask us about smaller projects like repairs and gutters." },
  { q: "Do you accept insurance payments?", a: "Yes. If your project is part of an insurance claim, financing can help cover your deductible or upgrades." },
];

export default function FinancingPage() {
  // Switched off in src/config/site.ts (site.features.financing) until confirmed.
  if (!site.features.financing) notFound();
  const f = site.financing;
  const applyHref = f.applyUrl.value || "/contact?service=Roof%20replacement&note=I%27d%20like%20to%20learn%20about%20financing.";
  return (
    <>
      <PageHero
        image="mountainDusk"
        eyebrow="Financing"
        title="A new roof now. Manageable payments over time."
        lead="A failing roof shouldn't wait for a perfect budget. Financing lets you protect your home today and pay over time."
        trail={[{ name: "Financing", path: "/financing" }]}
      >
        <ButtonLink href={applyHref} size="lg" arrow>{f.applyUrl.value ? "Apply for Financing" : "Ask About Financing"}</ButtonLink>
        <ButtonLink href="/cost-estimator" size="lg" variant="outline-light">Estimate Your Roof</ButtonLink>
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Payment calculator" title="See an example monthly payment." lead="Adjust the amount and term. Rates shown are examples for planning only." />
          <div className="mt-12"><FinancingCalculator /></div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="How it works" title="Four steps to a financed roof." />
            <div className="mt-8 rounded-3xl border border-dashed border-copper/50 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">Lending partner: {f.partnerName.value}</p>
                {f.partnerName.placeholder && <PlaceholderTag />}
              </div>
              <p className="mt-2 text-sm text-slate">
                Add your financing partner's name and application link in <code>src/config/site.ts</code>. Until then, the button above sends homeowners to the contact form to ask about options.
              </p>
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <span className="font-display text-sm font-bold text-copper tabular">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Financing FAQ" title="Common questions." />
            <Link href={applyHref} className={buttonClass("primary") + " mt-8"}>{f.applyUrl.value ? "Apply now" : "Ask about financing"}</Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
            <p className="mt-8 text-xs leading-relaxed text-slate">{f.disclosure}</p>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
