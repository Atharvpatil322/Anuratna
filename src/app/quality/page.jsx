import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import NumberedPoints from "@/components/sections/NumberedPoints";
import { createMetadata } from "@/lib/seo";
import { quality } from "@/content/quality";
import { products } from "@/content/products";
import { enquiryPaths } from "@/content/site";

export const metadata = createMetadata({
  title: "Quality & Certifications",
  description:
    "Anuratna’s approach to quality-focused sourcing: relationships at the source, specifications agreed up front, and certificates and quality documents shared on request.",
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ name: "Quality & Certifications", href: "/quality" }]} {...quality.header} />

      {/* ---------- Approach ----------
          First section under the header: rendered immediately (no reveal) for a fast first paint. */}
      <NumberedPoints id="approach-title" {...quality.approach} theme="ink" revealDisabled />

      {/* ---------- Label ---------- */}
      <section aria-labelledby="label-title" className="paper py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            {/* All three pouches, each on its own tint, slightly overlapping */}
            <div className="relative flex items-end justify-center rounded-sm bg-sand/70 px-4 pt-12 pb-8 sm:px-8">
              {products.map((product, i) => (
                <Image
                  key={product.slug}
                  src={product.image.src}
                  alt={product.image.alt}
                  width={product.image.width}
                  height={product.image.height}
                  sizes="(min-width: 1024px) 16vw, 30vw"
                  className={`w-[34%] max-w-52 drop-shadow-[0_18px_16px_rgb(58_35_24/0.22)] ${
                    i === 1 ? "relative z-10 -mx-[3%] -translate-y-[6%]" : ""
                  }`}
                />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <SectionHeading id="label-title" eyebrow={quality.label.eyebrow} title={quality.label.title} />
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {quality.label.items.map((item) => (
                <div key={item.term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-sm font-medium tracking-wide text-ink uppercase">{item.term}</dt>
                  <dd className="text-ink-soft">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Documents CTA ---------- */}
      <section aria-labelledby="docs-title" className="relative overflow-hidden bg-leaf py-20 text-cream sm:py-24">
        <LeafSprig className="pointer-events-none absolute -top-8 -right-8 h-72 rotate-[24deg] text-gold-light/15 max-md:hidden" />
        <Container size="narrow" className="relative text-center">
          <h2 id="docs-title" className="text-4xl text-cream sm:text-5xl">
            Need certificates or quality documents?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/85">
            If you are a business evaluating our products, ask us for certificates, specifications or other supporting
            documents and we’ll share what you need.
          </p>
          <OrnamentDivider tone="light" className="my-10" />
          <LinkButton href={enquiryPaths.b2b.href} variant="light" size="lg">
            Request documents
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
