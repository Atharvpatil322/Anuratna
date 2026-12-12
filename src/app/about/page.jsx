import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Pending from "@/components/ui/Pending";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, Motif, OrnamentDivider } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import EnquiryBand from "@/components/sections/EnquiryBand";
import { createMetadata } from "@/lib/seo";
import { about } from "@/content/about";
import { enquiry } from "@/content/home";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "About Us — An Indian Trade Partner for the World",
  description:
    "Anuratna Global Exports and Imports is an India-based trading, sourcing, export and import company, beginning with spices and agricultural products.",
  path: "/about",
});

const pendingFacts = [
  ["Founded", about.story.foundingYear],
  ["Founders", about.story.founders],
  ["Based in", about.story.location],
  ["Product categories", about.story.categories],
  ["Sourcing regions", about.story.sourcing],
];

export default function AboutPage() {
  const knownFacts = pendingFacts.filter(([, v]) => v);
  const showFacts = knownFacts.length > 0 || site.showPlaceholders;

  return (
    <>
      <PageHeader breadcrumbs={[{ name: "About Us", href: "/about" }]} {...about.header} />

      {/* ---------- Story ---------- */}
      <section aria-labelledby="story-title" className="bg-cream py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* First section after the header: visible immediately, image preloaded. */}
          <Reveal disabled className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <Image
                src={about.story.image.src}
                alt={about.story.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover object-[60%_center]"
              />
              <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-cream/70" />
            </div>
          </Reveal>

          <Reveal disabled className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="story-title" eyebrow={about.story.eyebrow} title={about.story.title} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
              {about.story.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            {showFacts && (
              <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-8 sm:grid-cols-2">
                {(site.showPlaceholders ? pendingFacts : knownFacts).map(([term, value]) => (
                  <div key={term}>
                    <dt className="text-xs font-medium tracking-eyebrow text-ink-soft uppercase">{term}</dt>
                    <dd className="mt-1.5 text-ink">{value ?? <Pending>To be confirmed</Pending>}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </Container>
      </section>

      {/* ---------- Values ---------- */}
      <section aria-labelledby="values-title" className="paper relative overflow-hidden py-20 sm:py-28">
        <LeafSprig className="pointer-events-none absolute -top-6 -left-6 h-72 -rotate-[18deg] text-olive/15 max-md:hidden" />
        <Container>
          <SectionHeading id="values-title" align="center" eyebrow={about.values.eyebrow} title={about.values.title} />
          <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
            {about.values.pillars.map((pillar, i) => (
              <li key={pillar.title} className="text-center md:px-10">
                <Reveal delay={i * 0.08}>
                  <Motif className="mx-auto size-6 text-gold" />
                  <h3 className="mt-5 text-4xl text-chilli">{pillar.title}</h3>
                  <p className="mx-auto mt-4 max-w-xs text-ink-soft">{pillar.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Mission & vision ---------- */}
      <section aria-label="Mission and vision" className="bg-ink py-20 text-cream sm:py-28">
        <Container className="grid gap-14 md:grid-cols-2 md:gap-20">
          {[about.mission, about.vision].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <Eyebrow tone="light">{item.title}</Eyebrow>
              <p className="mt-6 font-display text-3xl leading-snug text-cream sm:text-4xl">{item.body}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* ---------- Explore ---------- */}
      <section aria-labelledby="explore-title" className="bg-cream py-20 sm:py-24">
        <Container size="narrow" className="text-center">
          <h2 id="explore-title" className="text-4xl sm:text-5xl">
            See how we can work together
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Explore our services and our product categories: spices and agricultural products, with more to come.
          </p>
          <OrnamentDivider className="my-10" />
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <LinkButton href="/what-we-do" size="lg">
              What We Do
            </LinkButton>
            <LinkButton href="/products" variant="secondary" size="lg">
              Explore Our Products
            </LinkButton>
          </div>
        </Container>
      </section>

      <EnquiryBand {...enquiry} />
    </>
  );
}
