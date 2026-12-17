import { site } from "@/config/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { areas, getArea } from "@/config/areas";
import { services } from "@/config/services";
import { images } from "@/config/images";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, buttonClass } from "@/components/Button";
import { CallLink } from "@/components/CallLink";
import { SectionHeading } from "@/components/SectionHeading";
import { LeadForm } from "@/components/LeadForm";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { Reputation } from "@/components/Reputation";
import { reviewsAreSamples } from "@/config/content";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMetadata({
    title: `Roofing Contractor in ${a.name}, GA`,
    description: `Roof replacement, ${site.features.metal ? "metal roofing, " : ""}roof repair, inspections and gutters in ${a.name}, ${a.county}, Georgia. Free roof inspections from Benchmark Roofing, 5.0 stars on Google. Call (706) 499-1124.`,
    path: `/service-areas/${a.slug}`,
    image: images[a.image],
  });
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const nearby = a.nearby.map((n) => getArea(n)!).filter(Boolean);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Roofing in ${a.name}, GA`,
          serviceType: "Residential roofing",
          provider: { "@id": absoluteUrl("/#business") },
          areaServed: { "@type": "City", name: `${a.name}, GA`, containedInPlace: { "@type": "AdministrativeArea", name: `${a.county}, Georgia` } },
          url: absoluteUrl(`/service-areas/${a.slug}`),
        }}
      />
      <PageHero
        image={a.image}
        eyebrow={`${a.county}, Georgia`}
        title={`Roofing in ${a.name}, GA`}
        lead={a.intro}
        trail={[{ name: "Service Areas", path: "/service-areas" }, { name: `${a.name}, GA`, path: `/service-areas/${a.slug}` }]}
      >
        <ButtonLink href="/contact" size="lg" arrow>Free {a.name} Estimate</ButtonLink>
        <CallLink location={`area_${a.slug}`} className={buttonClass("outline-light", "lg")} />
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={`Roofing in ${a.name}`} title={`What ${a.name} roofs deal with.`} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {a.local.map((l, i) => (
              <li key={l.title} className="rounded-3xl bg-mist p-8" data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <h3 className="text-xl font-bold">{l.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`Roofing services in ${a.name}.`} />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col justify-between rounded-2xl bg-white p-6 transition hover:ring-1 hover:ring-copper">
                  <span>
                    <span className="block font-bold">{s.name}</span>
                    <span className="mt-1 block text-sm text-slate">{s.short}</span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-copper">Details <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="courses bg-ink py-24 text-white md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" eyebrow="Free estimate" title={`Request a roofing estimate in ${a.name}.`} lead="Tell us about your home and we'll be in touch to schedule a visit." />
            {nearby.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow text-white/60">Also serving nearby</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {nearby.map((n) => (
                    <li key={n.slug}>
                      <Link href={`/service-areas/${n.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-4 py-2 text-sm ring-1 ring-white/15 transition hover:bg-white hover:text-ink">
                        <MapPin className="size-3.5" aria-hidden />{n.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink md:p-9 lg:col-span-7">
            <LeadForm mode="estimate" compact />
          </div>
        </div>
      </section>

      {reviewsAreSamples && site.hidePlaceholders ? (
        <Reputation tone="light" />
      ) : (
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="Reviews" title="From homeowners nearby." /></div>
          <div className="lg:col-span-8"><ReviewCarousel /></div>
        </div>
      </section>
      )}
      <CTABand />
    </>
  );
}
