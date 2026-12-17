import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { areas } from "@/config/areas";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Img } from "@/components/Img";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "Service Areas | Roofing from Clayton to Gainesville, GA",
  description:
    "Benchmark Roofing serves Clayton, Tiger, Lake Burton, Sky Valley, Clarkesville, Demorest, Cornelia, Mount Airy, Helen, Cleveland, Lula and Gainesville, GA.",
  path: "/service-areas",
});

export default function AreasPage() {
  const counties = Array.from(new Set(areas.map((a) => a.county)));
  return (
    <>
      <PageHero
        image="aerialLakeEstate"
        eyebrow="Service areas"
        title="Roofing across the North Georgia mountains."
        lead="Serving homeowners and businesses throughout Rabun, Habersham, White and Hall counties."
        trail={[{ name: "Service Areas", path: "/service-areas" }]}
      >
        <ButtonLink href="/contact" size="lg" arrow>Get a Free Estimate</ButtonLink>
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a, i) => (
              <li key={a.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}>
                <Link href={`/service-areas/${a.slug}`} className="group block overflow-hidden rounded-3xl bg-mist">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img name={a.image} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="transition duration-700 ease-out-expo group-hover:scale-105" />
                    {a.primary && <span className="absolute left-4 top-4 rounded-full bg-copper px-3 py-1 text-xs font-semibold text-white">Home base</span>}
                  </div>
                  <div className="flex items-center justify-between p-6">
                    <span>
                      <span className="block text-xl font-bold">{a.name}, GA</span>
                      <span className="text-sm text-slate">{a.county}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-slate transition group-hover:text-copper" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-2xl text-slate">
            Don't see your town? We also work in nearby communities across {counties.join(", ")}. <Link href="/contact" className="font-semibold text-ink underline decoration-copper underline-offset-4">Ask us</Link> whether we serve your address.
          </p>
        </div>
      </section>
      <CTABand />
    </>
  );
}
