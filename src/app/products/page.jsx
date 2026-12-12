import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Pending from "@/components/ui/Pending";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import MotifList from "@/components/ui/MotifList";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import ProductArch from "@/components/products/ProductArch";
import PackFacts from "@/components/products/PackFacts";
import JsonLd from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import {
  productCategories,
  products,
  productsInCategory,
  productsPage,
  categoryEnquiryHref,
  productEnquiryHref,
  productHref,
} from "@/content/products";
import { enquiryPaths } from "@/content/site";

export const metadata = createMetadata({
  title: "Our Products — Spices, Agricultural Products & Custom Sourcing",
  description:
    "A growing portfolio of carefully sourced products for domestic and international markets, beginning with Indian spices and agricultural products.",
  path: "/products",
});

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Anuratna products",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: absoluteUrl(productHref(p.slug)),
    name: p.name,
  })),
};

/** One product as an alternating image/text row. The first row on the page is rendered immediately. */
function ProductRow({ product, flip, first }) {
  return (
    <article aria-labelledby={`${product.slug}-title`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      {/* The first row can be in the initial viewport on phones: render it
          immediately and preload its image (Largest Contentful Paint). */}
      <Reveal disabled={first} className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
        <Link href={productHref(product.slug)} tabIndex={-1} aria-hidden="true" className="group block">
          <ProductArch product={product} sizes="(min-width: 1024px) 24vw, 46vw" preload={first} hoverZoom />
        </Link>
      </Reveal>

      <Reveal disabled={first} delay={0.08} className={flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
        <p className="font-display text-xl text-ochre-deep italic">{product.hindiName}</p>
        <h3 id={`${product.slug}-title`} className="mt-1 text-4xl sm:text-5xl">
          <Link href={productHref(product.slug)} className="transition-colors hover:text-chilli">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm font-medium tracking-wide text-olive uppercase">{product.flavour}</p>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{product.summary}</p>

        <h4 className="mt-8 font-sans text-xs font-medium tracking-eyebrow text-ink-soft uppercase">Popular in</h4>
        <MotifList items={product.kitchenUses.slice(0, 4)} className="mt-4 grid gap-x-6 sm:grid-cols-2 sm:space-y-0 sm:gap-y-3" />

        <PackFacts product={product} className="mt-8" />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <LinkButton href={productHref(product.slug)}>
            View details<span className="sr-only"> for {product.name}</span>
          </LinkButton>
          <LinkButton href={productEnquiryHref(product.slug, "b2b")} variant="secondary">
            Enquire<span className="sr-only"> about {product.name}</span>
          </LinkButton>
        </div>
      </Reveal>
    </article>
  );
}

export default function ProductsPage() {
  const firstSlug = products[0]?.slug;

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "Our Products", href: "/products" }]}
        eyebrow={productsPage.eyebrow}
        title={productsPage.title}
        intro={productsPage.intro}
      >
        <div className="mt-5 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
          {productsPage.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p>
            {productsPage.customSourcing}{" "}
            <Link href={enquiryPaths.b2b.href} className="font-medium whitespace-nowrap text-chilli underline underline-offset-4 hover:decoration-2">
              {productsPage.customSourcingCta}
            </Link>
          </p>
        </div>

        {/* Jump links to each category */}
        <ul className="mt-8 flex flex-wrap gap-3">
          {productCategories.map((c) => (
            <li key={c.slug}>
              <a
                href={`#${c.slug}`}
                className="inline-block rounded-full border border-line bg-cream px-4 py-2 text-sm text-ink transition-colors hover:border-chilli hover:text-chilli"
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      {productCategories.map((category, ci) => {
        const items = productsInCategory(category.slug);
        return (
          <section
            key={category.slug}
            id={category.slug}
            aria-labelledby={`${category.slug}-heading`}
            className={`scroll-mt-20 py-20 sm:py-28 ${ci % 2 === 0 ? "bg-cream" : "paper border-t border-line"}`}
          >
            <Container>
              <div className="max-w-3xl">
                <Eyebrow>Category</Eyebrow>
                <h2 id={`${category.slug}-heading`} className="mt-5 text-5xl sm:text-6xl">
                  {category.name}
                </h2>
                {category.tagline && <p className="mt-3 font-display text-2xl text-olive italic">{category.tagline}</p>}
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">{category.summary}</p>
              </div>

              {items.length > 0 ? (
                <ol className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
                  {items.map((product, i) => (
                    <li key={product.slug}>
                      <ProductRow product={product} flip={i % 2 === 1} first={product.slug === firstSlug} />
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="mt-12 max-w-2xl rounded-sm border border-dashed border-ochre-deep/40 bg-cream/60 p-8">
                  <p className="text-lg text-ink">
                    <Pending>Product range to be confirmed</Pending>
                  </p>
                  <p className="mt-3 text-ink-soft">
                    Tell us the product, specification, quantity and destination you need, and we’ll let you know what we
                    can source.
                  </p>
                  <LinkButton href={categoryEnquiryHref(category.slug)} className="mt-6">
                    Enquire about {category.name.toLowerCase()}
                  </LinkButton>
                </div>
              )}
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="business-title" className="relative overflow-hidden bg-leaf py-20 text-cream sm:py-24">
        <LeafSprig className="pointer-events-none absolute -top-8 -right-8 h-72 rotate-[24deg] text-gold-light/15 max-md:hidden" />
        <Container size="narrow" className="relative text-center">
          <Eyebrow rules="both" tone="light" className="justify-center">
            For businesses
          </Eyebrow>
          <h2 id="business-title" className="mt-5 text-4xl text-cream sm:text-5xl">
            Have a specific sourcing requirement?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">
            We welcome enquiries from importers, distributors, wholesalers, food manufacturers, retailers and private-label
            businesses, in India and worldwide. Tell us which products you need, including products beyond our current
            portfolio, with quantities, packaging and destination, and we’ll get back to you.
          </p>
          <p className="mt-5">
            <Pending tone="light">Bulk pack sizes and minimum order quantities to be confirmed</Pending>
          </p>
          <OrnamentDivider tone="light" className="my-10" />
          <LinkButton href={enquiryPaths.b2b.href} variant="light" size="lg">
            Make a business enquiry
          </LinkButton>
        </Container>
      </section>

      <JsonLd data={itemListSchema} />
    </>
  );
}
