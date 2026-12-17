import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PlaceholderTag } from "@/components/PlaceholderTag";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Benchmark Roofing collects and uses information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero image="autumnLodge" eyebrow="Legal" title="Privacy policy" trail={[{ name: "Privacy Policy", path: "/privacy" }]} compact />
      <section className="py-20">
        <div className="container-x max-w-3xl space-y-6 leading-relaxed text-slate [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
          {!site.hidePlaceholders && <PlaceholderTag label="Template: review with your attorney" />}
          <p>This policy explains how {site.name} handles information you share through this website.</p>
          <h2>Information we collect</h2>
          <p>When you request an estimate or inspection, we collect the details you provide: name, phone number, email, property address, information about your roof and any photos you attach. If analytics is enabled, we also collect standard, aggregated usage data such as pages visited.</p>
          <h2>How we use it</h2>
          <p>We use your information to respond to your request, schedule visits, prepare estimates and provide service. We do not sell your personal information.</p>
          <h2>Who we share it with</h2>
          <p>Your request may pass through service providers we use to run the business, such as email delivery, customer management{site.features.financing ? " and financing partners you choose to apply with" : ""}. They may only use it to provide those services.</p>
          <h2>Text messages and calls</h2>
          <p>If you ask us to contact you by phone or text, we'll use the number you provide for your request. Message and data rates may apply. Reply STOP to opt out of texts.</p>
          <h2>Your choices</h2>
          <p>To update or delete information you've sent us, contact us at {site.email.value}.</p>
          <h2>Changes</h2>
          <p>We may update this policy. The current version is always on this page.</p>
        </div>
      </section>
    </>
  );
}
