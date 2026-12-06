import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductArch from "./ProductArch";
import { productHref } from "@/content/products";
import { cn } from "@/components/ui/cn";

/**
 * Compact product teaser. The whole card is one link (stretched from the
 * heading) for a single, clear tab stop per product.
 */
export default function ProductCard({ product, headingLevel: Heading = "h3", sizes, className }) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <ProductArch product={product} sizes={sizes} hoverZoom />

      <div className="mt-7 flex flex-1 flex-col">
        <p className="font-display text-lg text-ochre-deep italic">{product.hindiName}</p>
        <Heading className="mt-1 text-3xl">
          <Link
            href={productHref(product.slug)}
            className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-chilli focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 text-sm font-medium tracking-wide text-olive uppercase">{product.flavour}</p>
        <p className="mt-4 text-ink-soft">{product.summary}</p>
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-2 font-medium text-chilli underline decoration-chilli/30 underline-offset-[0.3em] transition-colors group-hover:decoration-chilli"
        >
          View product
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
        </span>
      </div>

      {/* Keyboard focus ring for the stretched link, drawn around the whole card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-md opacity-0 outline-2 outline-chilli group-has-[a:focus-visible]:opacity-100"
      />
    </article>
  );
}
