import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)} data-reveal>
      <p className={clsx("eyebrow", tone === "light" ? "text-copper-light" : "text-copper")}>{eyebrow}</p>
      <h2
        className={clsx(
          "display mt-4 text-[clamp(2rem,4.4vw,3.4rem)]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={clsx("mt-5 text-lg leading-relaxed", tone === "light" ? "text-white/70" : "text-slate")}>{lead}</p>
      )}
    </div>
  );
}
