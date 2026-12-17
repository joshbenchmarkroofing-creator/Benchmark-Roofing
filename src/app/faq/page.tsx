import { faqGroups } from "@/config/content";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Roofing FAQ",
  description:
    "Answers to common roofing questions: roof replacement cost, timelines, storm damage and insurance, warranties in North Georgia.",
  path: "/faq",
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqGroups.flatMap((g) => g.items))} />
      <PageHero
        image="ridgeCloseup"
        eyebrow="Frequently asked questions"
        title="Straight answers about your roof."
        trail={[{ name: "FAQ", path: "/faq" }]}
        compact
      >
        <ButtonLink href="/contact" size="lg" arrow>Ask Us Directly</ButtonLink>
      </PageHero>
      <section className="py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="FAQ topics" className="lg:col-span-3">
            <ul className="sticky top-24 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.title}>
                  <a href={`#${slug(g.title)}`} className="block rounded-full bg-mist px-4 py-2 text-sm font-medium transition hover:bg-ink hover:text-white lg:rounded-xl">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16 lg:col-span-9">
            {faqGroups.map((g) => (
              <section key={g.title} id={slug(g.title)} className="scroll-mt-24">
                <h2 className="eyebrow text-copper">{g.title}</h2>
                <div className="mt-4"><FaqList items={g.items} /></div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTABand title="Still have questions?" lead="Call or send a message. We'll give you a straight answer, even if it's that you don't need a new roof yet." />
    </>
  );
}
