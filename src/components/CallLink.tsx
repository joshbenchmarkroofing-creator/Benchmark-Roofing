"use client";
import clsx from "clsx";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

export function CallLink({
  className,
  children,
  location = "unknown",
  icon = true,
}: {
  className?: string;
  children?: React.ReactNode;
  location?: string;
  icon?: boolean;
}) {
  return (
    <a
      href={`tel:${site.phone.e164}`}
      onClick={() => track("click_to_call", { location })}
      className={clsx(!className?.match(/(^|\s)hidden(\s|$)/) && "inline-flex", "items-center gap-2", className)}
      aria-label={`Call ${site.name} at ${site.phone.display}`}
    >
      {icon && <Phone className="size-4 shrink-0" aria-hidden />}
      {children ?? <span className="tabular">{site.phone.display}</span>}
    </a>
  );
}
