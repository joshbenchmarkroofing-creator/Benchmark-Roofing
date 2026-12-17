"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { services } from "@/config/services";
import { Logo } from "./Logo";
import { CallLink } from "./CallLink";
import { buttonClass } from "./Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus when the route changes (state adjustment during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setServicesOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 z-50 transition-all duration-500 ease-out-expo",
        solid ? "bg-ink/92 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl" : "bg-transparent",
      )}
      style={{ top: solid ? 0 : "var(--notice-h, 0px)" }}
    >
      <div className={clsx("container-x flex items-center justify-between gap-6 transition-all duration-500", solid ? "h-16" : "h-20 md:h-24")}>
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          <div className="relative" onMouseLeave={() => setServicesOpen(false)}>
            <button
              type="button"
              className={clsx(
                "flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] font-medium text-white/85 transition hover:text-white",
                isActive("/services") && "text-white",
              )}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={(e) => (e.detail === 0 ? setServicesOpen((v) => !v) : setServicesOpen(true))}
              onMouseEnter={() => setServicesOpen(true)}
            >
              Services <ChevronDown className={clsx("size-3.5 transition", servicesOpen && "rotate-180")} aria-hidden />
            </button>
            <div
              id="services-menu"
              className={clsx(
                "absolute left-0 top-full pt-3 transition-all duration-300",
                servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="grid w-[34rem] grid-cols-2 gap-1 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-ink/5">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-xl p-3 transition hover:bg-mist"
                  >
                    <span className="block text-sm font-semibold text-ink">{s.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-slate">{s.short}</span>
                  </Link>
                ))}
                <Link href="/services" className="flex items-center rounded-xl bg-ink p-3 text-sm font-semibold text-white transition hover:bg-ink-3">
                  All services →
                </Link>
              </div>
            </div>
          </div>
          {nav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] font-medium transition hover:text-white",
                isActive(item.href) ? "text-white" : "text-white/75",
              )}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <CallLink location="header" className="hidden whitespace-nowrap text-sm font-semibold text-white/90 transition hover:text-white md:inline-flex xl:hidden 2xl:inline-flex" />
          <span className="hidden sm:block">
            <Link href="/contact" className={buttonClass("primary")}>
              Free Estimate
            </Link>
          </span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-white ring-1 ring-white/25 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

    </header>
      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={clsx(
          "fixed inset-x-0 bottom-0 top-16 z-[49] overflow-y-auto bg-ink transition-all duration-500 ease-out-expo xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 pb-32 pt-6">
          <p className="eyebrow mb-2 text-copper-light">Services</p>
          <div className="mb-6 grid grid-cols-2 gap-2">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-xl bg-white/5 px-3 py-3 text-sm font-medium text-white">
                {s.name}
              </Link>
            ))}
          </div>
          {nav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-white/10 py-4 font-display text-2xl font-semibold text-white"
              style={{ fontStretch: "112%" }}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="border-b border-white/10 py-4 font-display text-2xl font-semibold text-white" style={{ fontStretch: "112%" }}>
            Contact
          </Link>
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/contact" className={buttonClass("primary", "lg")}>Get a Free Estimate</Link>
            <CallLink location="mobile_menu" className={clsx(buttonClass("outline-light", "lg"))} />
          </div>
        </nav>
      </div>
    </>
  );
}
