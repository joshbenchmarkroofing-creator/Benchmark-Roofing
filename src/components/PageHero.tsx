import clsx from "clsx";
import type { ImageKey } from "@/config/images";
import { Img } from "./Img";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({
  image,
  eyebrow,
  title,
  lead,
  trail,
  children,
  compact = false,
}: {
  image: ImageKey;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  trail: { name: string; path: string }[];
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10">
        <Img name={image} priority sizes="100vw" className="animate-ken opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>
      <div className={clsx("container-x", compact ? "pb-16 pt-36 md:pb-20 md:pt-44" : "pb-20 pt-40 md:pb-28 md:pt-52")}>
        <Breadcrumbs trail={trail} />
        <p className="eyebrow mt-8 text-copper-light">{eyebrow}</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)]">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
