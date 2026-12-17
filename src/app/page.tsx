import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calculator, ClipboardCheck, Landmark, ShieldCheck, Star, Plane, Building2, Wallet } from "lucide-react";
import { site, ifMetal } from "@/config/site";
import { services } from "@/config/services";
import { areas } from "@/config/areas";
import { faqGroups, reviewsAreSamples, projects } from "@/config/content";
import { Img } from "@/components/Img";
import { ButtonLink, buttonClass } from "@/components/Button";
import { CallLink } from "@/components/CallLink";
import { SectionHeading } from "@/components/SectionHeading";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { RoofExplode } from "@/components/RoofExplode";
import { BeforeAfterPair } from "@/components/BeforeAfterPair";
import { Reputation } from "@/components/Reputation";
import { StatsRow } from "@/components/StatsRow";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";

const quickStarts = [
  { label: "Replace my roof", service: "Roof replacement" },
  { label: "Fix a leak", service: "Roof repair / leak" },
  { label: "Storm damage", service: "Storm damage / insurance" },
  ...ifMetal([{ label: "Metal roofing", service: "Metal roofing" }], []),
  { label: "Free inspection", service: "Free roof inspection" },
  { label: "Gutters", service: "Gutters" },
];

const promises = [
  { icon: Plane, title: "Free inspections", body: "Ladder and drone, always free." },
  { icon: ShieldCheck, title: "Insured, with claim help", body: "We work with your insurance company." },
  { icon: Building2, title: "Residential to commercial", body: "Homes, new builds and businesses." },
  { icon: Wallet, title: "Financing available", body: "Ask Josh about options." },
];

const steps = [
  { title: "Free inspection", body: "Josh checks the roof up close and with a drone, then tells you plainly what he found." },
  { title: "Clear estimate", body: "A price for your roof, help picking the shingle and color, and help with the insurance claim if a storm did the damage." },
  { title: "Install", body: "Tarps down, old roof off to the deck, bad decking replaced and the new roof installed. Many homes are done in a day." },
  { title: "Clean-up", body: "The site is cleaned before the crew leaves. Reviewers say the new roof is the only sign they were there." },
];

const showcase = ["copperMetal", "aerialLakeEstate", "lakeBoathouse", "modernFarmhouse", "dormerSunset"] as const;

export default function HomePage() {
  const featuredFaqs = faqGroups.flatMap((g) => g.items).slice(0, 5);
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 -z-10">
          <Img name="hero" priority sizes="100vw" className="animate-ken object-[center_55%]" />
          <div className="absolute inset-0 bg-ink/35 lg:bg-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/20" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="container-x grid gap-12 pb-16 pt-36 md:pt-48 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7">
            <a href={site.ratings.google.url} target="_blank" rel="noopener noreferrer" className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15">
              <span className="flex text-copper-light" aria-hidden>{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3.5 fill-current" />)}</span>
              <span><strong className="font-semibold">{site.ratings.google.rating}</strong> on Google · {site.ratings.google.count} reviews</span>
            </a>
            <h1 className="display mt-7 animate-fade-up text-[clamp(2.9rem,7.4vw,6rem)] [animation-delay:120ms]">
              North Georgia roofs, built to a <span className="copper-text">higher standard.</span>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/75 [animation-delay:240ms] md:text-xl">
              Roof replacement, repairs, storm damage and {ifMetal("metal roofing", "gutters")} from Clayton to Gainesville. Free inspections, honest answers, and a crew that leaves nothing behind but a new roof.
            </p>
            <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
              <ButtonLink href="/schedule-inspection" size="lg" arrow>Book a Free Inspection</ButtonLink>
              <CallLink location="hero" className={buttonClass("outline-light", "lg")} />
            </div>
          </div>

          <div className="animate-fade-up self-end [animation-delay:480ms] lg:col-span-5 lg:pl-8">
            <div className="rounded-3xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur-xl md:p-7">
              <p className="font-display text-lg font-semibold">What can we help with?</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {quickStarts.map((q) => (
                  <Link
                    key={q.label}
                    href={`/contact?service=${encodeURIComponent(q.service)}`}
                    className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15 transition hover:bg-white hover:text-ink"
                  >
                    {q.label}
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
                <Link href="/cost-estimator" className="group flex items-center gap-2 text-white/80 hover:text-white">
                  <Calculator className="size-4 text-copper-light" aria-hidden /> Price my roof
                  <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />
                </Link>
                <Link href="/schedule-inspection" className="group flex items-center gap-2 text-white/80 hover:text-white">
                  <ShieldCheck className="size-4 text-copper-light" aria-hidden /> Book inspection
                  <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-ink/60 backdrop-blur">
          <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <p.icon className="mt-0.5 size-5 shrink-0 text-copper-light" aria-hidden />
                <span>
                  <span className="block text-sm font-semibold">{p.title}</span>
                  <span className="block text-xs text-white/55">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Services" title="From a single leak to a whole new roof." />
            <ButtonLink href="/services" variant="outline" arrow>All services</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <li key={s.slug} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full min-h-[17rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-white"
                >
                  <Img name={s.hero} sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="opacity-70 transition duration-700 ease-out-expo group-hover:scale-105 group-hover:opacity-80" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <span className="relative">
                    <span className={i === 0 ? "block font-display text-3xl font-bold md:text-4xl" : "block font-display text-xl font-bold"}>{s.name}</span>
                    <span className="mt-2 block max-w-md text-sm text-white/70">{s.short}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-light">
                      Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li data-reveal className="sm:col-span-2 lg:col-span-1">
              <Link href="/contact" className="group flex h-full min-h-[17rem] flex-col justify-between rounded-3xl bg-copper p-6 text-white transition hover:bg-copper-dark">
                <ClipboardCheck className="size-8" aria-hidden />
                <span>
                  <span className="block font-display text-xl font-bold">Not sure what you need?</span>
                  <span className="mt-2 block text-sm text-white">Tell us what you're seeing. We'll inspect and recommend the right fix.</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">Request a visit <ArrowRight className="size-4" aria-hidden /></span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* REAL BEFORE / AFTER */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Mid-install & finished" title="Same house. New roof." lead="Drag across a real Benchmark job: the crew mid-install, then the finished roof, shot from the same spot in the yard." />
            <ButtonLink href="/gallery" variant="outline" arrow>See more projects</ButtonLink>
          </div>
          <div className="mt-12" data-reveal>
            <BeforeAfterPair />
          </div>
        </div>
      </section>

      {/* REVIEWS (sample reviews are swapped for public ratings in client-demo mode) */}
      {reviewsAreSamples && site.hidePlaceholders ? (
        <Reputation tone="light" />
      ) : (
      <section className="courses bg-ink py-24 text-white md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading tone="light" eyebrow="Google reviews" title="40 reviews. Every one five stars." lead="Word for word from Benchmark Roofing's Google profile." />
            {reviewsAreSamples && (
              <p className="mt-5 text-sm text-white/55">
                These are layout samples. Add real reviews (with permission) in <code>src/config/content.ts</code>.
              </p>
            )}
            {site.social.google ? (
              <a href={site.social.google} className={buttonClass("outline-light") + " mt-8"} target="_blank" rel="noopener noreferrer">Read all 40 on Google</a>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            <ReviewCarousel tone="dark" />
          </div>
        </div>
        <StatsRow />
      </section>
      )}
      {!reviewsAreSamples && <Reputation tone="light" />}

      {/* HOW IT WORKS + SCROLL-DRIVEN ROOF TEARDOWN (one process section) */}
      <section className="courses bg-ink pt-24 text-white md:pt-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading tone="light" eyebrow="How it works" title="Four steps. No surprises." lead="From the first call to the last nail picked up, here's what happens." />
            <ButtonLink href="/schedule-inspection" className="mt-8" arrow>Book a free inspection</ButtonLink>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-ink-2 p-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <span className="font-display text-sm font-bold text-copper-light tabular">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <RoofExplode />

      {/* ESTIMATOR + FINANCING (or inspection when financing is switched off) */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-4 lg:grid-cols-2">
          <Link href="/cost-estimator" className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-10" data-reveal>
            <Img name="aerialPoolEstate" sizes="(min-width:1024px) 50vw, 100vw" className="-z-10 opacity-55 transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <Calculator className="size-8 text-copper-light" aria-hidden />
            <span className="mt-5 block font-display text-3xl font-bold">Roof cost estimator</span>
            <span className="mt-2 block max-w-md text-white/70">Size, pitch, material and extras. Get a sample price range in under a minute.</span>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-copper-light">Estimate my roof <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
          {site.features.financing ? (
          <Link href="/financing" className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-copper p-8 text-white md:p-10" data-reveal>
            <Img name="mountainDusk" sizes="(min-width:1024px) 50vw, 100vw" className="-z-10 opacity-30 mix-blend-multiply transition duration-700 group-hover:scale-105" />
            <Landmark className="size-8" aria-hidden />
            <span className="mt-5 block font-display text-3xl font-bold">Financing options</span>
            <span className="mt-2 block max-w-md text-white">Don't put off a failing roof. See example monthly payments and how to apply.</span>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold">See payments <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
          ) : (
          <Link href="/schedule-inspection" className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-copper p-8 text-white md:p-10" data-reveal>
            <Img name="droneInspection" sizes="(min-width:1024px) 50vw, 100vw" className="-z-10 opacity-30 mix-blend-multiply transition duration-700 group-hover:scale-105" />
            <ClipboardCheck className="size-8" aria-hidden />
            <span className="mt-5 block font-display text-3xl font-bold">Book a free roof inspection</span>
            <span className="mt-2 block max-w-md text-white">Pick a day and time. Josh will check your roof up close and from the air, at no charge.</span>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold">Choose a time <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
          )}
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-mist md:grid-cols-12">
            <div className="relative aspect-[16/10] md:col-span-5 md:aspect-auto md:h-full md:min-h-72">
              <Img name="tent" sizes="(min-width:768px) 40vw, 100vw" className="object-[50%_70%]" />
            </div>
            <div className="p-8 md:col-span-7 md:p-12 md:pl-4" data-reveal>
              <p className="eyebrow text-copper">About Benchmark Roofing</p>
              <h2 className="display mt-3 text-[clamp(1.7rem,3.4vw,2.6rem)]">Serving is our standard.</h2>
              <p className="mt-4 leading-relaxed text-slate">
                Benchmark Roofing was established to serve North Georgia with top-notch quality. Owner {site.owner} is on your roof, not just on the phone: he inspects, explains, and oversees the work. As one reviewer put it, he's &ldquo;not happy unless you're happy.&rdquo;
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/about" variant="outline" arrow>Our approach</ButtonLink>
                <ButtonLink href="/gallery" variant="ghost" arrow>See projects</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="courses bg-ink py-24 text-white md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading tone="light" eyebrow="Recent work" title="Lake homes, mountain homes, new builds." lead={`Every photo on this site is a Benchmark Roofing job: ${projects.length} of them in the gallery.`} />
            <ButtonLink href="/gallery" variant="outline-light" arrow>See the gallery</ButtonLink>
          </div>
          <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4">
            {showcase.map((k, i) => (
              <li key={k} className={i === 0 ? "relative col-span-2 row-span-2 overflow-hidden rounded-2xl" : "relative overflow-hidden rounded-2xl"} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}>
                <Img name={k} sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="transition duration-700 hover:scale-105" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Service areas" title="From Sky Valley to Gainesville." lead="Benchmark serves homeowners and businesses across Rabun, Habersham, White and Hall counties, including Clayton, Lake Burton, Clarkesville, Cornelia and Helen." />
            <ButtonLink href="/service-areas" variant="outline" className="mt-8" arrow>All service areas</ButtonLink>
          </div>
          <ul className="grid grid-cols-2 gap-2 self-center sm:grid-cols-3 lg:col-span-7">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="group flex items-center justify-between rounded-2xl bg-white px-4 py-4 ring-1 ring-ink/5 transition hover:ring-copper">
                  <span>
                    <span className="block font-semibold">{a.name}</span>
                    <span className="block text-xs text-slate">{a.county}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-slate transition group-hover:text-copper" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions homeowners ask first." />
            <ButtonLink href="/faq" variant="outline" className="mt-8" arrow>All questions</ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={featuredFaqs} />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
