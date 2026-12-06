/**
 * Resolves the public base URL without assuming a domain has been bought.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production URL → Vercel deployment
 * URL → localhost.
 */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;

  return `http://localhost:${process.env.PORT || 3000}`;
}

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

/**
 * Only the production deployment may be indexed. Vercel preview and
 * development deployments are kept out of search results.
 */
export function isIndexable() {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return process.env.NODE_ENV === "production";
}
