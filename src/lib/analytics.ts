/**
 * Google Analytics 4 helpers. Set NEXT_PUBLIC_GA_ID (e.g. "G-XXXXXXX") to
 * enable tracking. Without it, these functions do nothing.
 *
 * Recommended GA4 key events (mark as conversions in GA):
 *   generate_lead  – estimate or inspection form submitted
 *   click_to_call  – phone link tapped
 *   estimator_complete – cost estimator used
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}
