import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";
import { showPlaceholder, site, formattedAddress } from "@/config/site";
import { CallLink } from "./CallLink";
import { PlaceholderTag } from "./PlaceholderTag";

export function ContactAside({ other }: { other: "estimate" | "inspection" }) {
  return (
    <aside className="space-y-6">
      <div className="rounded-3xl bg-ink p-8 text-white">
        <p className="eyebrow text-copper-light">Talk to us</p>
        <p className="mt-3 font-semibold">{site.legalName.value}</p>
        <CallLink location="contact_aside" className="mt-4 font-display text-3xl font-bold hover:text-copper-light" />
        {site.phone.placeholder && <PlaceholderTag className="mt-2" label="Placeholder number" />}
        <ul className="mt-8 space-y-4 text-sm text-white/75">
          {showPlaceholder(site.email.placeholder) || !site.email.placeholder ? (
            <li className="flex gap-3">
            <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              <a href={`mailto:${site.email.value}`} className="hover:text-white">{site.email.value}</a>
              {site.email.placeholder && <PlaceholderTag className="ml-2" label="Placeholder" />}
            </span>
          </li>
            ) : null}
          <li className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{formattedAddress()}<br /><span className="text-white/50">Serving Clayton to Gainesville</span></span>
          </li>
          {site.hours.length > 0 && (
<li className="flex gap-3">
            <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              {site.hours.map((h) => (
                <span key={h.days} className="block">{h.days}: {h.open}{h.close && ` – ${h.close}`}</span>
              ))}
            </span>
          </li>
            )}
        </ul>
      </div>
      <div className="rounded-3xl bg-mist p-8">
        <h2 className="text-lg font-bold">What happens next</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate">
          <li><strong className="text-ink">1.</strong> We review your request and photos.</li>
          <li><strong className="text-ink">2.</strong> We contact you to confirm a visit time.</li>
          <li><strong className="text-ink">3.</strong> We inspect, measure and photograph your roof.</li>
          <li><strong className="text-ink">4.</strong> You get a free estimate and straight answers.</li>
        </ol>
      </div>
      <p className="px-2 text-sm text-slate">
        {other === "inspection" ? (
          <>Need a specific appointment? <Link href="/schedule-inspection" className="font-semibold text-ink underline decoration-copper underline-offset-4">Schedule an inspection</Link>.</>
        ) : (
          <>Want a full estimate instead? <Link href="/contact" className="font-semibold text-ink underline decoration-copper underline-offset-4">Request a free estimate</Link>.</>
        )}
      </p>
    </aside>
  );
}
