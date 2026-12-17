import { useSyncExternalStore } from "react";

/** In-memory router for the single-file demo (no server, no URL routing). */
type Route = { path: string; query: string; hash: string };
let route: Route = { path: "/", query: "", hash: "" };
const subs = new Set<() => void>();

export function parse(href: string): Route {
  const [beforeHash, hash = ""] = href.split("#");
  const [path = "", query = ""] = beforeHash.split("?");
  return { path: (path || route.path).replace(/\/+$/, "") || "/", query, hash };
}

export function navigate(href: string) {
  const next = parse(href);
  const samePage = next.path === route.path && !next.query;
  route = next;
  (window as unknown as { __jrQuery?: string }).__jrQuery = next.query ? "?" + next.query : "";
  subs.forEach((f) => f());
  const scroll = () => {
    const el = next.hash ? document.getElementById(next.hash) : null;
    if (el) el.scrollIntoView({ behavior: samePage ? "smooth" : "auto", block: "start" });
    else if (!samePage || !next.hash) window.scrollTo({ top: 0 });
  };
  setTimeout(scroll, samePage ? 0 : 60);
}

export const getRoute = () => route;
export function useRoute() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => route,
    () => route,
  );
}
