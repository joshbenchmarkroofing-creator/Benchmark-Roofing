import type { Metadata } from "next";
import { site, formattedAddress } from "@/config/site";
import { areas } from "@/config/areas";
import { services } from "@/config/services";
import { images, type Photo } from "@/config/images";

export const absoluteUrl = (path = "/") => `${site.url.replace(/\/$/, "")}${path === "/" ? "" : path}`;

export function pageMetadata({
  title,
  description,
  path,
  image = images.hero,
}: {
  title: string;
  description: string;
  path: string;
  image?: Photo;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image.src] },
  };
}

/**
 * RoofingContractor structured data. Placeholder contact details are left
 * out on purpose so search engines never receive unverified information.
 */
export function businessJsonLd() {
  const a = site.address;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    legalName: site.legalName.value,
    url: absoluteUrl("/"),
    image: absoluteUrl(images.hero.src),
    description:
      "Roofing contractor serving Rabun, Habersham, White and Hall counties in North Georgia: roof replacement, roof repair, storm damage and insurance claims, free roof inspections, " + (site.features.metal ? "metal roofing, " : "") + "gutters, new construction and commercial roofing.",
    address: {
      "@type": "PostalAddress",
      ...(a.street && !a.placeholder ? { streetAddress: a.street } : {}),
      addressLocality: a.city,
      addressRegion: a.region,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      addressCountry: a.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    areaServed: areas.map((ar) => ({ "@type": "City", name: `${ar.name}, GA` })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Roofing services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
    paymentAccepted: "Credit card",
  };
  if (!site.phone.placeholder) data.telephone = site.phone.e164;
  if (!site.email.placeholder) data.email = site.email.value;
  if (!site.hoursPlaceholder && site.openingHoursSchema.length) data.openingHours = site.openingHoursSchema;
  const sameAs = Object.values(site.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  if (site.foundedYear) data.foundingDate = String(site.foundedYear);
  return data;
}

export function serviceJsonLd(s: (typeof services)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { "@id": absoluteUrl("/#business") },
    areaServed: areas.map((a) => `${a.name}, GA`),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absoluteUrl(t.path) })),
  };
}

export const addressLine = formattedAddress;
