import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { ContactAside } from "@/components/ContactAside";

export const metadata = pageMetadata({
  title: "Schedule a Roof Inspection",
  description:
    "Book a free roof inspection with Benchmark Roofing in Clayton, Clarkesville and North Georgia. Drone and hands-on inspections for storm damage, leaks or a home purchase.",
  path: "/schedule-inspection",
});

export default function SchedulePage() {
  return (
    <>
      <PageHero
        image="droneInspection"
        eyebrow="Roof inspection"
        title="Schedule a roof inspection."
        lead="Pick a preferred day and time window. Josh will confirm by phone or text, then inspect your roof up close and from the air. It's free."
        trail={[{ name: "Schedule an Inspection", path: "/schedule-inspection" }]}
        compact
      />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold">Request an appointment</h2>
            <p className="mt-2 text-slate">Monday through Saturday. Fields marked <span className="text-copper">*</span> are required.</p>
            <div className="mt-8">
              <LeadForm mode="inspection" />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ContactAside other="estimate" />
          </div>
        </div>
      </section>
    </>
  );
}
