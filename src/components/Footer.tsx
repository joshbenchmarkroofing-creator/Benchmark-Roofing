import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { showPlaceholder, site, formattedAddress, nav } from "@/config/site";
import { services } from "@/config/services";
import { areas } from "@/config/areas";
import { Logo } from "./Logo";
import { CallLink } from "./CallLink";
import { PlaceholderTag } from "./PlaceholderTag";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="courses bg-ink text-white/70">
      <div className="container-x grid gap-12 pb-16 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Roof replacement, repairs, storm damage, {site.features.metal ? "metal roofing, " : ""}gutters and commercial roofing from Clayton to Gainesville. Serving is our standard.
          </p>
          <p className="mt-8 text-sm font-semibold text-white">{site.legalName.value}</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <CallLink location="footer" className="font-semibold text-white hover:text-copper-light" />
              {site.phone.placeholder && <PlaceholderTag className="ml-2" label="Placeholder" />}
            </li>
            {showPlaceholder(site.email.placeholder) || !site.email.placeholder ? (
            <li className="flex items-center gap-2">
              <Mail className="size-4" aria-hidden />
              <a href={`mailto:${site.email.value}`} className="hover:text-white">{site.email.value}</a>
              {site.email.placeholder && <PlaceholderTag label="Placeholder" />}
            </li>
            ) : null}
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>{formattedAddress()}</span>
            </li>
            {site.hours.length > 0 && (
<li className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {site.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.open}{h.close && ` – ${h.close}`}
                  </span>
                ))}
                {site.hoursPlaceholder && <PlaceholderTag className="mt-1" label="Confirm hours" />}
              </span>
            </li>
            )}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="eyebrow text-white">Services</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Service areas</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {areas.map((a) => (
                <li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="hover:text-white">{a.name}, GA</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Company</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {nav.slice(1).map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
              ))}
              <li><Link href="/schedule-inspection" className="hover:text-white">Schedule an Inspection</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact &amp; Free Estimate</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 pt-6 pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] text-xs text-white/45 md:flex-row md:justify-between md:pb-6">
          <p>© {year} {site.legalName.value}. All rights reserved.</p>
          <p>Roofing contractor serving Rabun, Habersham, White and Hall counties, Georgia.</p>
        </div>
      </div>
    </footer>
  );
}
