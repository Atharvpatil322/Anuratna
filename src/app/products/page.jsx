import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Pending from "@/components/ui/Pending";
import { LinkButton } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/Ornaments";
import MotifList from "@/components/ui/MotifList";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import ProductArch from "@/components/products/ProductArch";
import PackFacts from "@/components/products/PackFacts";
import JsonLd from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import { products, productEnquiryHref, productHref } from "@/content/products";
import { enquiryPaths } from "@/content/site";

export const metadata = createMetadata({
  title: "Our Products — Ginger, Garlic & Red Chilli Powder",
  description:
    "Explore Anuratna’s ginger powder (sonth), garlic powder (lahsun) and red chilli powder (lal mirch) — single-ingredient spices. Enquire for retail or wholesale.",
  path: "/products",
});

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Anuratna spice powders",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: absoluteUrl(productHref(p.slug)),
    name: p.name,
  })),
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "Our Products", href: "/products" }]}
        eyebrow="Our Products"
        title="Ginger, garlic & red chilli powders"
        intro="Three essentials of the Indian kitchen, each packed as a single-ingredient powder. Explore each spice, how it is used, and how to enquire for your home or your business."
      />

      <section aria-label="Product catalogue" className="bg-cream py-20 sm:py-28">
        <Container>
          <ol className="space-y-24 sm:space-y-32">
            {products.map((product, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={product.slug}>
                  <article aria-labelledby={`${product.slug}-title`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    {/* The first row can be in the initial viewport on phones: render it
                        immediately and preload its image (Largest Contentful Paint). */}
                    <Reveal disabled={i === 0} className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
                      <Link href={productHref(product.slug)} tabIndex={-1} aria-hidden="true" className="group block">
                        <ProductArch product={product} sizes="(min-width: 1024px) 24vw, 46vw" preload={i === 0} hoverZoom />
                      </Link>
                    </Reveal>

                    <Reveal disabled={i === 0} delay={0.08} className={flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
                      <p className="font-display text-xl text-ochre-deep italic">{product.hindiName}</p>
                      <h2 id={`${product.slug}-title`} className="mt-1 text-4xl sm:text-5xl">
                        <Link href={productHref(product.slug)} className="transition-colors hover:text-chilli">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm font-medium tracking-wide text-olive uppercase">{product.flavour}</p>
                      <p className="mt-5 text-lg leading-relaxed text-ink-soft">{product.summary}</p>

                      <h3 className="mt-8 font-sans text-xs font-medium tracking-eyebrow text-ink-soft uppercase">
                        Popular in
                      </h3>
                      <MotifList items={product.kitchenUses.slice(0, 4)} className="mt-4 grid gap-x-6 sm:grid-cols-2 sm:space-y-0 sm:gap-y-3" />

                      <PackFacts product={product} className="mt-8" />

                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        <LinkButton href={productHref(product.slug)}>
                          View details<span className="sr-only"> for {product.name}</span>
                        </LinkButton>
                        <LinkButton href={productEnquiryHref(product.slug)} variant="secondary">
                          Enquire<span className="sr-only"> about {product.name}</span>
                        </LinkButton>
                      </div>
                    </Reveal>
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="business-title" className="paper border-t border-line py-20 sm:py-24">
        <Container size="narrow" className="text-center">
          <Eyebrow rules="both" className="justify-center">
            For businesses
          </Eyebrow>
          <h2 id="business-title" className="mt-5 text-4xl sm:text-5xl">
            Sourcing spices for your business?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            We welcome enquiries from restaurants, caterers, retailers, distributors and food manufacturers. Tell us which
            products you need, in what quantities and packaging, and we’ll get back to you.
          </p>
          <p className="mt-5">
            <Pending>Bulk pack sizes and minimum order quantities to be confirmed</Pending>
          </p>
          <OrnamentDivider className="my-10" />
          <LinkButton href={enquiryPaths.b2b.href} size="lg">
            Make a business enquiry
          </LinkButton>
        </Container>
      </section>

      <JsonLd data={itemListSchema} />
    </>
  );
}
