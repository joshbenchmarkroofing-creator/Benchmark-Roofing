import { ifMetal } from "@/config/site";
import { galleryIsDemo } from "@/config/content";
import { pageMetadata } from "@/lib/seo";
import { images } from "@/config/images";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JobStory } from "@/components/JobStory";
import { BeforeAfterPair } from "@/components/BeforeAfterPair";
import { CTABand } from "@/components/CTABand";

export const metadata = pageMetadata({
  title: "Roofing Project Gallery | Before & After",
  description:
    ifMetal("Browse roof replacement, metal roofing, repair and gutter projects", "Browse roof replacement and repair projects") + " by Benchmark Roofing across North Georgia, including before-and-after photos.",
  path: "/gallery",
  image: images.aerialLakeEstate,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="aerialLakeEstate"
        eyebrow="Project gallery"
        title="Roofs we're proud to put our name on."
        lead="Every photo is a real Benchmark Roofing job. Filter by project type, tap any photo for a closer look, and see how a job runs step by step."
        trail={[{ name: "Projects", path: "/gallery" }]}
      >
        <ButtonLink href="/contact" size="lg" arrow>Start Your Project</ButtonLink>
      </PageHero>

      {galleryIsDemo && (
        <div className="bg-copper-soft">
          <p className="container-x py-3 text-sm text-copper-dark">
            Add more project photos in <code>src/config/content.ts</code>.
          </p>
        </div>
      )}

      <section className="py-20 md:py-24">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Before & after" title="Same barn. New roof." />
          <div className="mt-10" data-reveal>
            <BeforeAfterPair />
          </div>
          <div className="mt-24" />
          <SectionHeading eyebrow="Inside a roof replacement" title="From tear-off to walkthrough." lead="Tap through the stages of a full replacement." />
          <div className="mt-12 max-w-5xl" data-reveal>
            <JobStory />
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
