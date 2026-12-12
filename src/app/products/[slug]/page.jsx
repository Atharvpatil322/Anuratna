import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotifList from "@/components/ui/MotifList";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Motif } from "@/components/ui/Ornaments";
import { cn } from "@/components/ui/cn";
import Reveal from "@/components/motion/Reveal";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import EnquiryBand from "@/components/sections/EnquiryBand";
import ProductArch from "@/components/products/ProductArch";
import PackFacts from "@/components/products/PackFacts";
import SpecTable from "@/components/products/SpecTable";
import { createMetadata } from "@/lib/seo";
import { getCategory, getProduct, productEnquiryHref, productHref, products } from "@/content/products";
import { articles, journalCategories } from "@/content/journal";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return createMetadata({
    title: `${product.name} (${product.hindiName})`,
    description: product.metaDescription,
    path: productHref(product.slug),
    image: { url: product.ogImage, width: 1200, height: 630, alt: product.image.alt },
  });
}

/** Small heading used for the columns inside a section. */
function ColumnHeading({ children, className }) {
  return <h3 className={cn("border-b border-line pb-3 text-2xl sm:text-3xl", className)}>{children}</h3>;
}

/** One row in a "keep exploring" list: the whole row is a single link. */
function ExploreLink({ href, children }) {
  return (
    <Link href={href} className="group flex items-center gap-5 py-4">
      {children}
      <ArrowRight
        aria-hidden="true"
        className="ml-auto size-5 shrink-0 text-chilli transition-transform group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </Link>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const others = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const related = articles.filter((a) => a.spices.includes(product.slug));
  const spice = product.name.toLowerCase();

  return (
    <>
      {/* ---------- Overview ----------
          The catalogue already shows each product's short summary, so this page
          leads with the fuller description instead of repeating it. */}
      <section aria-labelledby="product-title" className="paper border-b border-line">
        <Container className="pt-8 pb-14 sm:pb-16 lg:pb-20">
          <Breadcrumbs
            items={[
              { name: "Our Products", href: "/products" },
              { name: product.name, href: productHref(product.slug) },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ProductArch product={product} sizes="(min-width: 1024px) 24vw, 46vw" preload />
            </div>

            <div className="lg:col-span-7">
              <p className="font-display text-2xl text-ochre-deep italic">{product.hindiName}</p>
              <h1 id="product-title" className="mt-1 text-5xl sm:text-6xl">
                {product.name}
              </h1>
              <p className="mt-4 text-sm font-medium tracking-wide text-olive uppercase">{product.flavour}</p>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                {product.description.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <PackFacts product={product} className="mt-8" />

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <LinkButton href={productEnquiryHref(product.slug, "b2b")} size="lg">
                  Bulk & export enquiry
                </LinkButton>
                <LinkButton href={productEnquiryHref(product.slug, "b2c")} variant="secondary" size="lg">
                  Ask about this product
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Uses + kitchen tip ---------- */}
      <section aria-labelledby="uses-title" className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading id="uses-title" eyebrow="Ways to use it" title={`How ${spice} is used`} />
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <ColumnHeading>In the kitchen</ColumnHeading>
              <MotifList items={product.kitchenUses} className="mt-5" />
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-4">
              <ColumnHeading>In food production</ColumnHeading>
              <MotifList items={product.businessUses} className="mt-5" />
            </Reveal>
            <Reveal delay={0.12} className="md:col-span-2 lg:col-span-4">
              <aside aria-labelledby="tip-title" className="h-full bg-sand/60 p-6 sm:p-8">
                <p id="tip-title" className="flex items-center gap-2 text-xs font-medium tracking-eyebrow text-terracotta uppercase">
                  <Motif className="size-3.5 text-gold" />
                  Kitchen tip
                </p>
                <p className="mt-4 font-display text-xl leading-snug text-ink italic sm:text-2xl">{product.tip}</p>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Specifications ---------- */}
      <section aria-labelledby="spec-title" className="paper border-y border-line py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="spec-title"
              eyebrow="Product details"
              title="Specifications"
              intro="Need a detailed specification sheet for your business? Ask us and we’ll share what you need."
            />
            <TextLink href={productEnquiryHref(product.slug, "b2b")} className="mt-6">
              Request specifications
            </TextLink>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SpecTable rows={product.specifications} caption={`${product.name} specifications`} />
            <p className="mt-6 text-ink-soft">
              For certifications and our approach to quality, see{" "}
              <Link href="/quality" className="text-chilli underline underline-offset-4 hover:decoration-2">
                Quality &amp; Certifications
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- Keep exploring: related journal articles + other products in the category ---------- */}
      {(related.length > 0 || others.length > 0) && (
      <section aria-labelledby="explore-title" className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading id="explore-title" eyebrow="Keep exploring" title={`More on ${spice}`} />
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {related.length > 0 && (
              <div>
                <ColumnHeading>From the journal</ColumnHeading>
                <ul className="divide-y divide-line border-b border-line">
                  {related.map((a) => (
                    <li key={a.slug}>
                      <ExploreLink href={`/journal/${a.slug}`}>
                        <span>
                          <span className="block text-xs font-medium tracking-eyebrow text-terracotta uppercase">
                            {journalCategories[a.category]}
                          </span>
                          <span className="mt-1 block font-display text-xl leading-snug text-ink transition-colors group-hover:text-chilli sm:text-2xl">
                            {a.title}
                          </span>
                        </span>
                      </ExploreLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {others.length > 0 && (
              <div>
                <ColumnHeading>More {category ? category.name.toLowerCase() : "products"}</ColumnHeading>
                <ul className="divide-y divide-line border-b border-line">
                  {others.map((p) => (
                    <li key={p.slug}>
                      <ExploreLink href={productHref(p.slug)}>
                        <span aria-hidden="true" className={cn("relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full", p.tint)}>
                          <Image
                            src={p.image.src}
                            alt=""
                            width={p.image.width}
                            height={p.image.height}
                            sizes="48px"
                            className="absolute bottom-[6%] left-1/2 h-[78%] w-auto max-w-none -translate-x-1/2"
                          />
                        </span>
                        <span>
                          <span className="block font-display text-lg text-ochre-deep italic">{p.hindiName}</span>
                          <span className="block font-display text-2xl text-ink transition-colors group-hover:text-chilli">
                            {p.name}
                          </span>
                        </span>
                      </ExploreLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>
      )}

      <EnquiryBand
        eyebrow="Enquire"
        title={`Interested in ${product.name}?`}
        paths={[
          {
            audience: "For businesses",
            title: "Bulk, export & wholesale",
            body: `Tell us about your ${spice} requirements: specification, quantities, packaging and destination.`,
            cta: { label: "Make a business enquiry", href: productEnquiryHref(product.slug, "b2b") },
          },
          {
            audience: "Everyone else",
            title: "Product questions",
            body: `Have a question about our ${spice}? We’re happy to help.`,
            cta: { label: "Send us a message", href: productEnquiryHref(product.slug, "b2c") },
          },
        ]}
      />
    </>
  );
}
