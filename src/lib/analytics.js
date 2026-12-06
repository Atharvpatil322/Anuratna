import { isIndexable } from "./site-url";

/** GA4 measurement ID, only on the production deployment and only if valid. */
export function getGaId() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return id && /^G-[A-Z0-9]{4,}$/.test(id) && isIndexable() ? id : null;
}

/** Sends a GA4 event if Analytics is loaded; a no-op otherwise. */
export function trackEvent(name, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
