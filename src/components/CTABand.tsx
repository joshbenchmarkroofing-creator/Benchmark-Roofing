import { site } from "@/config/site";
import Link from "next/link";
import { Img } from "./Img";
import { ButtonLink } from "./Button";
import { CallLink } from "./CallLink";
import { buttonClass } from "./Button";

export function CTABand({
  title = "Ready for a roof you won't have to think about?",
  lead = "Free roof inspections and free estimates, with honest answers and no pressure. Call Josh or send a quick request.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10">
        <Img name="farmhouse" sizes="100vw" className="opacity-55 object-[center_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/40" />
      </div>
      <div className="container-x py-24 md:py-32">
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow text-copper-light">Free inspections across North Georgia</p>
          <h2 className="display mt-4 text-[clamp(2.2rem,5vw,4rem)]">{title}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">{lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg" arrow>Get My Free Estimate</ButtonLink>
            <CallLink location="cta_band" className={buttonClass("outline-light", "lg")} />
          </div>
          <p className="mt-8 text-sm text-white/60">
            Planning your budget?{" "}
            {site.features.financing && (
              <>
                <Link href="/financing" className="font-semibold text-white underline decoration-copper underline-offset-4 hover:text-copper-light">
                  See financing options
                </Link>{" "}
                or{" "}
              </>
            )}
            <Link href="/cost-estimator" className="font-semibold text-white underline decoration-copper underline-offset-4 hover:text-copper-light">
              try the cost estimator
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
