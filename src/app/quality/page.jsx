import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Pending from "@/components/ui/Pending";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import NumberedPoints from "@/components/sections/NumberedPoints";
import { createMetadata } from "@/lib/seo";
import { quality } from "@/content/quality";
import { products } from "@/content/products";
import { enquiryPaths, site } from "@/content/site";

export const metadata = createMetadata({
  title: "Quality & Certifications",
  description:
    "Anuratna’s approach to quality-focused sourcing: relationships at the source, specifications agreed up front, and clear, verifiable product information.",
  path: "/quality",
});

export default function QualityPage() {
  const showCerts = quality.certifications.length > 0 || site.showPlaceholders;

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

      {/* ---------- Certifications ---------- */}
      {showCerts && (
        <section aria-labelledby="certs-title" className="bg-cream border-t border-line py-20 sm:py-28">
          <Container>
            <SectionHeading id="certs-title" eyebrow="Certifications" title="Certifications & compliance" />
            {quality.certifications.length > 0 ? (
              <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {quality.certifications.map((c) => (
                  <li key={c.name} className="border-t-2 border-gold pt-6">
                    <FileCheck2 aria-hidden="true" className="size-7 text-terracotta" strokeWidth={1.4} />
                    <h3 className="mt-4 text-2xl">{c.name}</h3>
                    {c.issuer && <p className="mt-1 text-ink-soft">{c.issuer}</p>}
                    {c.number && <p className="mt-3 text-sm">Licence / certificate no.: {c.number}</p>}
                    {c.validUntil && <p className="text-sm">Valid until: {c.validUntil}</p>}
                    {c.documentUrl && (
                      <a href={c.documentUrl} className="mt-3 inline-block text-chilli underline underline-offset-4">
                        View certificate
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-10 max-w-2xl rounded-sm border border-dashed border-ochre-deep/40 bg-cream/60 p-8">
                <FileCheck2 aria-hidden="true" className="size-7 text-ochre-deep" strokeWidth={1.4} />
                <p className="mt-4 text-lg text-ink">
                  <Pending>Certification details to be confirmed</Pending>
                </p>
                <p className="mt-3 text-ink-soft">
                  Anuratna’s certifications, licence numbers and supporting documents will be listed here once confirmed.
                </p>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* ---------- Documents CTA ---------- */}
      <section aria-labelledby="docs-title" className="relative overflow-hidden bg-leaf py-20 text-cream sm:py-24">
        <LeafSprig className="pointer-events-none absolute -top-8 -right-8 h-72 rotate-[24deg] text-gold-light/15 max-md:hidden" />
        <Container size="narrow" className="relative text-center">
          <h2 id="docs-title" className="text-4xl text-cream sm:text-5xl">
            Need quality documentation?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/85">
            If you are a business evaluating our products, ask us for specifications or supporting documents and we’ll
            share what you need.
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
