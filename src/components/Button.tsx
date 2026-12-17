import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "light" | "outline" | "outline-light" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-copper text-white hover:bg-copper-dark shadow-[0_10px_30px_-12px_rgb(156_90_38/0.6)]",
  light: "bg-white text-ink hover:bg-mist",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white/35 text-white hover:bg-white hover:text-ink",
  ghost: "text-ink hover:text-copper px-0!",
};

export const buttonClass = (variant: Variant = "primary", size: "md" | "lg" = "md") =>
  clsx(
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out-expo",
    size === "lg" ? "px-7 py-4 text-[1.02rem]" : "px-5 py-3 text-sm",
    styles[variant],
  );

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={clsx(buttonClass(variant, size), className)}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </Link>
  );
}
