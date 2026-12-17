"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ClipboardCheck } from "lucide-react";
import { CallLink } from "./CallLink";

/** Sticky call / estimate bar on phones. Hidden on the contact pages. */
export function MobileCTA() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname.startsWith("/contact") || pathname.startsWith("/schedule-inspection")) return null;
  return (
    <div
      className={clsx(
        "mobile-cta fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 backdrop-blur-lg transition-transform duration-500 ease-out-expo md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))", paddingTop: "0.75rem" }}
    >
      <div className="container-x grid grid-cols-[auto_1fr] gap-3">
        <CallLink
          location="mobile_sticky"
          className="h-12 justify-center rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink"
        >
          <span>Call</span>
        </CallLink>
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-copper text-sm font-semibold text-white"
        >
          <ClipboardCheck className="size-4" aria-hidden /> Free Estimate
        </Link>
      </div>
    </div>
  );
}
