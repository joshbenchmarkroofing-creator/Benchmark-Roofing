import { site } from "@/config/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { services, getService, serviceOptions, serviceFormOption } from "@/config/services";
import { areas } from "@/config/areas";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { images } from "@/config/images";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, buttonClass } from "@/components/Button";
import { CallLink } from "@/components/CallLink";
import { Img } from "@/components/Img";
import { FaqList } from "@/components/FaqList";
import { LeadForm } from "@/components/LeadForm";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: images[s.hero] });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.related.map((r) => getService(r)!).filter(Boolean);
  const formService = serviceFormOption[s.slug] ?? serviceOptions[serviceOptions.length - 1];

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <PageHero
        image={s.hero}
        eyebrow={`${s.name} · North Georgia`}
        title={s.name}
        lead={s.short}
        trail={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}
      >
        <ButtonLink href={`/contact?service=${encodeURIComponent(formService)}`} size="lg" arrow>Get a Free Estimate</ButtonLink>
        <CallLink location={`service_${s.slug}`} className={buttonClass("outline-light", "lg")} />
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-2xl font-medium leading-snug md:text-3xl">{s.intro}</p>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {s.gallery.map((g) => (
                <div key={g} className="relative aspect-[4/3] overflow-hidden rounded-2xl" data-reveal>
                  <Img name={g} sizes="(min-width:1024px) 20vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-mist p-8">
              <h2 className="text-xl font-bold">What's included</h2>
              <ul className="mt-5 space-y-3">
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-sm"><Check className="size-5 shrink-0 text-copper" aria-hidden />{x}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3 border-t border-ink/10 pt-6">
                <Link href="/cost-estimator" className={buttonClass("outline")}>Estimate the cost</Link>
                {site.features.financing && <Link href="/financing" className={buttonClass("ghost")}>Financing →</Link>}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={s.slug === "roof-replacement" || s.slug === "roof-repairs" || s.slug === "gutters" ? "Signs it's time" : "Why homeowners choose it"} title={s.slug === "roof-inspections" ? "When to schedule an inspection" : `Is ${s.name.toLowerCase()} right for you?`} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.signs.map((x, i) => (
              <li key={x.title} className="rounded-3xl bg-white p-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <h3 className="text-lg font-bold">{x.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Our process" title="How the work gets done." />
          </div>
          <ol className="relative space-y-0 lg:col-span-8">
            {s.process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/10 py-7" data-reveal>
                <span className="font-display text-2xl font-bold text-copper tabular">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="courses bg-ink py-24 text-white md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" eyebrow="Free estimate" title={`Get a ${s.name.toLowerCase()} estimate.`} lead="Tell us about your home. We'll follow up to schedule a time to inspect and measure." />
            <p className="mt-8 text-sm text-white/60">Prefer to talk? <CallLink location={`service_form_${s.slug}`} icon={false} className="font-semibold text-white underline decoration-copper underline-offset-4" /></p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink md:p-9 lg:col-span-7">
            <LeadForm mode={s.slug === "roof-inspections" ? "inspection" : "estimate"} compact />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={`${s.name} questions`} />
          </div>
          <div className="lg:col-span-8"><FaqList items={s.faqs} /></div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="eyebrow text-copper">Related services</h2>
            <ul className="mt-5 space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="group flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-semibold transition hover:text-copper">
                    {r.name} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-copper">{s.name} near you</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium transition hover:bg-ink hover:text-white">
                    {a.name}, GA
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
