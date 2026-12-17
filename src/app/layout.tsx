import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { absoluteUrl, businessJsonLd } from "@/lib/seo";
import { images } from "@/config/images";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { RevealObserver } from "@/components/Reveal";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderNotice, showNotice, NOTICE_HEIGHT } from "@/components/PlaceholderNotice";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Benchmark Roofing | Roofing Contractor in Clayton, Clarkesville & North Georgia",
    template: "%s | Benchmark Roofing",
  },
  description:
    "Benchmark Roofing: roof replacement, roof repair, storm damage and insurance claims, " + (site.features.metal ? "metal roofing, " : "") + "gutters and commercial roofing across Clayton, Clarkesville, Cornelia, Helen and North Georgia. 5.0 stars on Google. Free inspections: (706) 499-1124.",
  applicationName: site.name,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: images.hero.src, width: images.hero.width, height: images.hero.height }],
  },
  formatDetection: { telephone: true },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e0f11",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const notice = showNotice();
  return (
    <html
      lang="en-US"
      className="antialiased"
      style={{ ["--notice-h" as string]: notice ? `${NOTICE_HEIGHT}px` : "0px" }}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-copper px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <PlaceholderNotice />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCTA />
        <RevealObserver />
        <Analytics />
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
