import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { ContactAside } from "@/components/ContactAside";

export const metadata = pageMetadata({
  title: "Free Roof Inspection & Estimate | Contact Benchmark Roofing",
  description:
    "Request a free roof inspection or estimate from Benchmark Roofing in Clayton, Clarkesville and North Georgia. Call (706) 499-1124 or send photos of your roof.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="whiteColonial"
        eyebrow="Free estimate"
        title="Let's look at your roof."
        lead="Tell us a little about your home. Add photos if you have them. We'll follow up to schedule a time to inspect and measure."
        trail={[{ name: "Contact", path: "/contact" }]}
        compact
      />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold">Request your free estimate</h2>
            <p className="mt-2 text-slate">Fields marked <span className="text-copper">*</span> are required.</p>
            <div className="mt-8">
              <LeadForm mode="estimate" />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ContactAside other="inspection" />
          </div>
        </div>
      </section>
    </>
  );
}
