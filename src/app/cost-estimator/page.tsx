import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CostEstimator } from "@/components/CostEstimator";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "Roof Replacement Cost Estimator",
  description:
    "Estimate the cost of a new roof in North Georgia. Enter your home size, pitch and material for a sample price range on " + (site.features.metal ? "shingle or metal" : "shingle") + " roof replacement" + (site.features.financing ? ", plus example financing" : "") + ".",
  path: "/cost-estimator",
});

const notes = [
  { q: "What is a roofing square?", a: "Roofers measure in squares. One square covers 100 square feet of roof surface. A 2,000 sq ft two-story home often has somewhere around 13 to 20 squares, depending on pitch and overhangs." },
  { q: "Why is this a range and not a price?", a: "Final cost depends on measured roof area, decking condition, flashing details, access and the exact product line. We confirm all of that during a free inspection and give you a written price." },
  { q: "What makes a roof cost more?", a: "Steeper pitches, multiple old layers, many valleys and dormers, rotten decking, chimneys and skylights, and premium materials like designer shingles." },
];

export default function EstimatorPage() {
  return (
    <>
      <PageHero
        image="aerialPoolEstate"
        eyebrow="Roof replacement cost estimator"
        title="What will a new roof cost?"
        lead="Adjust the details below for a sample price range. When you're ready, send it to us and we'll turn it into a real estimate."
        trail={[{ name: "Cost Estimator", path: "/cost-estimator" }]}
        compact
      />
      <section className="py-20 md:py-24">
        <div className="container-x">
          <CostEstimator />
        </div>
      </section>
      <section className="bg-mist py-24">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="Understanding your estimate" title="How roof pricing works." /></div>
          <div className="lg:col-span-8"><FaqList items={notes} /></div>
        </div>
      </section>
      <CTABand title="Get a real number for your roof." lead="A free inspection and estimate from Josh, with straight answers about what your roof needs." />
    </>
  );
}
