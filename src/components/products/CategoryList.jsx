import Link from "next/link";
import { TextLink } from "@/components/ui/Button";
import Pending from "@/components/ui/Pending";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";
import { categoryHref, productCategories, productsInCategory } from "@/content/products";
import { enquiryPaths } from "@/content/site";

/**
 * Every product category as a tile: name, summary and range, linking to its
 * section on the products page. A category with no products yet links to a
 * business enquiry instead. Driven by `productCategories`, so new categories
 * appear without layout changes.
 */
export default function CategoryList({ className, headingLevel: Heading = "h3" }) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-12 md:grid-cols-2", className)}>
      {productCategories.map((category, i) => {
        const hasProducts = productsInCategory(category.slug).length > 0;
        return (
          <li key={category.slug}>
            <Reveal delay={i * 0.08} className="h-full border-t-2 border-gold pt-7">
              <Heading className="text-3xl sm:text-4xl">
                <Link href={categoryHref(category.slug)} className="transition-colors hover:text-chilli">
                  {category.name}
                </Link>
              </Heading>
              {category.tagline && (
                <p className="mt-2 font-display text-xl text-olive italic">{category.tagline}</p>
              )}
              <p className="mt-4 leading-relaxed text-ink-soft">{category.summary}</p>
              <p className="mt-4 text-sm">
                {category.range ? (
                  <>
                    <span className="font-medium tracking-wide text-ink uppercase">Range: </span>
                    <span className="text-ink-soft">{category.range}</span>
                  </>
                ) : (
                  <Pending>Product range to be confirmed</Pending>
                )}
              </p>
              <TextLink href={hasProducts ? categoryHref(category.slug) : enquiryPaths.b2b.href} className="mt-6">
                {hasProducts ? `Explore ${category.name.toLowerCase()}` : "Enquire about sourcing"}
              </TextLink>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
