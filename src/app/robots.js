import { absoluteUrl, isIndexable } from "@/lib/site-url";

/**
 * /robots.txt
 *
 * Production: crawl everything and use the sitemap.
 * Other deployments (Vercel previews, local): crawling is allowed on purpose so
 * search engines can see each page's `noindex` tag. A robots.txt block would
 * hide that tag, and a blocked URL can still end up indexed if linked.
 */
export default function robots() {
  if (!isIndexable()) {
    return { rules: { userAgent: "*", allow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
