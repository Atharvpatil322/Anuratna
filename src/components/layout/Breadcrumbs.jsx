import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/lib/site-url";
import { cn } from "@/components/ui/cn";

/**
 * Visible breadcrumb trail plus matching BreadcrumbList structured data.
 * `items` excludes Home, which is always prepended; the last item is the
 * current page.
 */
export default function Breadcrumbs({ items, className }) {
  const trail = [{ name: "Home", href: "/" }, ...items];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-soft">
        {trail.map((item, i) => {
          const isCurrent = i === trail.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-ink-soft/60" strokeWidth={1.5} />}
              {isCurrent ? (
                <span aria-current="page" className="text-ink">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="underline-offset-4 transition-colors hover:text-chilli hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}
