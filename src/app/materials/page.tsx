import { ifMetal } from "@/config/site";
import { colors } from "@/config/materials";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { MaterialStudio, RoofFinder, MaterialCompare } from "@/components/MaterialStudio";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "Roofing Materials & Color Options",
  description:
    ifMetal("Compare architectural shingles, designer shingles, exposed-fastener metal and standing seam roofing.", "Compare 3-tab, architectural and designer shingles.") + " Preview roof colors on a house, compare lifespans and sample prices, and find the right roof for your North Georgia home.",
  path: "/materials",
});

export default function MaterialsPage() {
  const shingle = colors.filter((c) => c.family === "shingle");
  const metal = colors.filter((c) => c.family === "metal");
  return (
    <>
      <PageHero
        image={ifMetal("copperMetal", "aerialGrayShingles")}
        eyebrow="Materials & colors"
        title="Find the roof that fits your home, budget and plans."
        lead="Take the four-question roof finder, preview colors on a house, then compare materials side by side."
        trail={[{ name: "Materials", path: "/materials" }]}
      >
        <ButtonLink href="#finder" size="lg">Start the roof finder</ButtonLink>
        <ButtonLink href="#compare" size="lg" variant="outline-light">Compare materials</ButtonLink>
      </PageHero>

      <section id="finder" className="courses scroll-mt-20 bg-ink-2 py-24 text-white md:py-28">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="Roof finder" title="Which roof is right for you?" lead="Your answers stay in your browser. Nothing is sent anywhere." />
          <div className="mt-14"><RoofFinder /></div>
        </div>
      </section>

      <section id="studio" className="scroll-mt-20 py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Color previewer" title="See it on a house before you decide." lead="Choose a material and color, then switch siding colors to see how they work together." />
          <div className="mt-14"><MaterialStudio /></div>
        </div>
      </section>

      <section id="compare" className="scroll-mt-20 bg-mist py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Side by side" title="Compare roofing materials." lead="Pick any three. Ratings are general guidance; prices are editable sample ranges per square (100 sq ft) installed." />
          <div className="mt-12"><MaterialCompare /></div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Color library" title="Popular color families." lead="Names are general color families. Josh will match your pick to the exact manufacturer product, such as a GAF or CertainTeed shingle." />
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {[{ title: "Shingle colors", list: shingle }, { title: "Metal colors", list: metal }].filter((g) => g.list.length).map((g) => (
              <div key={g.title}>
                <h3 className="text-xl font-bold">{g.title}</h3>
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {g.list.map((c) => (
                    <li key={c.id}>
                      <div className="aspect-square rounded-2xl ring-1 ring-ink/10" style={{ background: g.title.startsWith("Metal") ? `repeating-linear-gradient(90deg, ${c.hex} 0 18px, ${c.shade} 18px 20px)` : `repeating-linear-gradient(180deg, ${c.hex} 0 14px, ${c.shade} 14px 16px)` }} />
                      <p className="mt-2 text-sm font-semibold">{c.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABand title="Found a color you like?" lead="Book a free inspection and Josh will help you choose the exact shingle and color for your home." />
    </>
  );
}
