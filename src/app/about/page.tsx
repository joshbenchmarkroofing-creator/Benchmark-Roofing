import { ShieldCheck, Plane, Sparkles, MessagesSquare, HardHat, FileCheck2 } from "lucide-react";
import { site, visible } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { PlaceholderTag } from "@/components/PlaceholderTag";
import { Img } from "@/components/Img";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "About Benchmark Roofing | Josh Anderson, North Georgia Roofer",
  description:
    "Meet Benchmark Roofing, a North Georgia roofing contractor led by Josh Anderson. Insured, free inspections, 5.0 stars from 40 Google reviews. Serving Clayton to Gainesville.",
  path: "/about",
});

const standards = [
  { icon: HardHat, title: "Owner on the job", body: "Josh oversees the work himself. Reviewers mention him on site making sure it's done right." },
  { icon: Plane, title: "Drone and hands-on inspections", body: "Every slope seen from the air, and the problem spots checked up close from a ladder." },
  { icon: ShieldCheck, title: "Property protected", body: "Tarps over drives, walkways and landscaping before the old roof comes off." },
  { icon: Sparkles, title: "Clean job sites", body: "The site is cleaned before the crew leaves. \u201cYou would never know they were there.\u201d" },
  { icon: MessagesSquare, title: "Clear communication", body: "From the first call to the last bundle, you know what's happening and when." },
  { icon: FileCheck2, title: "Help with insurance", body: "Storm damage documented, and much of the back-and-forth with your insurer handled for you." },
];
export default function AboutPage() {
  const w = site.warranties;
  return (
    <>
      <PageHero
        image="autumnLodge"
        eyebrow="About us"
        title="Serving is our standard."
        lead="Benchmark Roofing is a North Georgia roofing contractor serving homes and businesses from Clayton and Sky Valley down to Gainesville."
        trail={[{ name: "About", path: "/about" }]}
      >
        <ButtonLink href="/schedule-inspection" size="lg" arrow>Book a Free Inspection</ButtonLink>
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow text-copper">Our story</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">Top-notch quality, and straight answers.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
              <p>
                Benchmark Roofing was established to serve North Georgia with top-notch quality. Led by {site.owner}, the company handles every kind of roofing need, from a small leak on a family home to new construction and commercial buildings.
              </p>
              <p>
                Benchmark is insured and always offers free inspections. Homeowners say the same things again and again: Josh is honest, he explains everything, the crew shows up early, and the job site is spotless when they leave. That&rsquo;s why every one of Benchmark&rsquo;s 40 Google reviews is five stars.
              </p>
              {!site.hidePlaceholders && (
              <p className="rounded-2xl border border-dashed border-copper/50 bg-copper-soft/60 p-5 text-base text-copper-dark">
                <PlaceholderTag className="mb-2" label="Owner story" />
                <br />
                Add the company's story here: when Josh started Benchmark, why, and what he's proud of. Real details (and a photo of the owner and crew) are one of the strongest trust signals on a contractor website.
              </p>
              )}
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl lg:col-span-6" data-reveal>
            <Img name="tent" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="What homeowners can count on." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {standards.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}>
                <s.icon className="size-7 text-copper" aria-hidden />
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-20 py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Credentials" title="Insured, and rated by your neighbors." lead="Always ask any roofer for proof of insurance before work begins." />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {visible(site.credentials).map((c) => (
              <li key={c.label} className={c.placeholder ? "rounded-3xl border border-dashed border-copper/50 p-7" : "rounded-3xl bg-mist p-7"}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold">{c.label}</h3>
                  {c.placeholder && <PlaceholderTag />}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="warranties" className="courses scroll-mt-20 bg-ink py-24 text-white md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading tone="light" eyebrow="Warranties" title="Protection in writing." lead="Your estimate spells out the warranty coverage for the materials on your roof." />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {visible([w.workmanship, w.manufacturer]).map((x) => (
              <div key={x.title} className={x.placeholder ? "rounded-3xl border border-dashed border-copper-light/50 p-8" : "rounded-3xl bg-white/6 p-8 ring-1 ring-white/10"}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold">{x.title}</h3>
                  {x.placeholder && <PlaceholderTag />}
                </div>
                <p className="mt-3 leading-relaxed text-white/70">{x.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
