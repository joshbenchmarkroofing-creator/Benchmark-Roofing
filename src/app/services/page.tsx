import { ifMetal } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, serviceFormOption } from "@/config/services";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Img } from "@/components/Img";
import { CTABand } from "@/components/CTABand";
import { SectionHeading } from "@/components/SectionHeading";
import { materials } from "@/config/materials";
import { pricing } from "@/config/pricing";
import { usd } from "@/lib/format";

export const metadata = pageMetadata({
  title: "Roofing Services in Clayton, Clarkesville & North Georgia",
  description:
    ifMetal("Roof replacement, architectural shingles, metal and standing seam roofing, roof repairs,", "Roof replacement, architectural shingles, roof repairs,") + " inspections, seamless gutters and siding for homes in Clayton and Northeast Georgia.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="installUnderlayment"
        eyebrow="Residential roofing services"
        title="One crew for every part of your roof."
        lead={`Whether it's a single leak or ${ifMetal("a complete standing seam system", "a full replacement")}, we inspect first, explain what we find, and recommend only what your home needs.`}
        trail={[{ name: "Services", path: "/services" }]}
      >
        <ButtonLink href="/contact" size="lg" arrow>Get a Free Estimate</ButtonLink>
        <ButtonLink href="/schedule-inspection" size="lg" variant="outline-light">Schedule an Inspection</ButtonLink>
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x space-y-6">
          {services.map((s, i) => (
            <article key={s.slug} className="grid overflow-hidden rounded-3xl bg-mist md:grid-cols-12" data-reveal>
              <div className={`relative min-h-64 md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                <Img name={s.hero} sizes="(min-width:768px) 42vw, 100vw" />
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-12">
                <p className="eyebrow text-copper tabular">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">{s.name}</h2>
                <p className="mt-4 max-w-xl leading-relaxed text-slate">{s.intro}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-copper" />{x}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <ButtonLink href={`/services/${s.slug}`} arrow>{s.name} details</ButtonLink>
                  <Link href={`/contact?service=${encodeURIComponent(serviceFormOption[s.slug])}`} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-copper">
                    Request an estimate <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {/* MATERIALS */}
      <section className="border-t border-ink/10 py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Materials" title={ifMetal("Shingle or metal? Compare before you choose.", "Compare shingles before you choose.")} lead="Preview colors on a house, compare lifespans and sample prices side by side, or let the roof finder suggest a fit." />
            <ButtonLink href="/materials" arrow>Open the material selector</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {materials.filter((m) => ifMetal(["architectural", "exposed-metal", "standing-seam"], ["three-tab", "architectural", "designer"]).includes(m.id)).map((m, i) => (
              <li key={m.id} className="overflow-hidden rounded-3xl ring-1 ring-ink/10" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <div className="relative aspect-[16/10]">
                  <Img name={m.image} sizes="(min-width:768px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{m.summary}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4 text-sm">
                    <div><dt className="text-xs text-slate">Lifespan</dt><dd className="font-semibold">{m.lifespan}</dd></div>
                    <div><dt className="text-xs text-slate">Sample price</dt><dd className="font-semibold tabular">from {usd(pricing.perSquare[m.id].low)}/sq</dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand />
    </>
  );
}
