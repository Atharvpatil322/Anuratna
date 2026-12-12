import { absoluteUrl } from "@/lib/site-url";
import { products, productHref } from "@/content/products";
import { articles, articleHref } from "@/content/journal";

/**
 * /sitemap.xml — generated from the content files, so new products and
 * articles are included automatically. `lastModified` is only given where a
 * real date exists (an article's publishedAt); Google ignores inaccurate dates.
 */
export default function sitemap() {
  const pages = ["/", "/what-we-do", "/products", "/about", "/quality", "/contact", "/journal"].map((path) => ({
    url: absoluteUrl(path),
  }));

  const productPages = products.map((p) => ({ url: absoluteUrl(productHref(p.slug)) }));

  const articlePages = articles.map((a) => ({
    url: absoluteUrl(articleHref(a.slug)),
    ...(a.publishedAt && { lastModified: a.publishedAt }),
  }));

  return [...pages, ...productPages, ...articlePages];
}
