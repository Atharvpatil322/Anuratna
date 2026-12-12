import { site } from "@/content/site";

export const defaultOgImage = {
  url: "/images/og/anuratna-og.jpg",
  width: 1200,
  height: 630,
  alt: "Ginger, garlic and dried red chillies — Anuratna Global Exports and Imports, sourcing from India",
};

/**
 * Builds complete per-page metadata. Next.js merges metadata shallowly, so the
 * Open Graph and Twitter objects are always returned in full.
 *
 * @param {object} opts
 * @param {string} [opts.title]      Page title (the layout template adds "| Anuratna")
 * @param {string} [opts.absoluteTitle] Full title used as-is (e.g. the homepage)
 * @param {string} opts.description  Unique meta description (~150–160 chars)
 * @param {string} opts.path         Site-relative canonical path, e.g. "/products"
 * @param {object} [opts.image]      Open Graph image { url, width, height, alt }
 * @param {string} [opts.type]       Open Graph type: "website" | "article"
 * @param {boolean} [opts.noindex]   Exclude the page from search engines
 */
export function createMetadata({ title, absoluteTitle, description, path, image, type = "website", noindex = false }) {
  const ogImage = image ?? defaultOgImage;
  const fullTitle = absoluteTitle ?? (title ? `${title} | ${site.name}` : `${site.name} — ${site.descriptor}`);

  return {
    title: absoluteTitle || !title ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
