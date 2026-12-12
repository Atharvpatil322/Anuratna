import Image from "next/image";
import { BriefcaseBusiness, Globe, Quote, Route, Search, ShieldCheck, Sprout, Truck, Wheat } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Pending from "@/components/ui/Pending";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import EnquiryBand from "@/components/sections/EnquiryBand";
import { createMetadata } from "@/lib/seo";
import { about } from "@/content/about";
import { enquiry } from "@/content/home";
import { enquiryPaths, site } from "@/content/site";

export const metadata = createMetadata({
  title: "About Us — Your Global Sourcing and Trading Partner",
  description:
    "Anuratna Global Exports and Imports is an India-based international trading company specializing in product sourcing, exports, imports and supply chain management.",
  path: "/about",
});

const elementIcons = { roots: Sprout, producers: Wheat, supply: Route, trade: Globe };
const approachIcons = { sourcing: Search, quality: ShieldCheck, commercial: BriefcaseBusiness, logistics: Truck };

const pendingFacts = [
  ["Founded", about.story.foundingYear],
  ["Founder", `${about.founder.name}, ${about.founder.role}`],
  ["Based in", about.story.location],
  ["Product categories", about.story.categories],
  ["Sourcing regions", about.story.sourcing],
];

export default function AboutPage() {
  const { founder } = about;
  const knownFacts = pendingFacts.filter(([, v]) => v);
  const showFacts = knownFacts.length > 0 || site.showPlaceholders;

  return (
    <>
      <PageHeader breadcrumbs={[{ name: "About Us", href: "/about" }]} {...about.header} />

      {/* ---------- Company positioning ----------
          First section after the header: rendered immediately (no reveal). */}
      <section aria-labelledby="positioning-title" className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading id="positioning-title" eyebrow={about.positioning.eyebrow} title={about.positioning.title} />
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
                {about.positioning.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="border-t-2 border-gold bg-sand/50 p-8 sm:p-10">
                <h3 className="text-3xl">{about.positioning.approach.title}</h3>
                <ul className="mt-6 divide-y divide-line">
                  {about.positioning.approach.items.map(({ icon, label }) => {
                    const Icon = approachIcons[icon] ?? Search;
                    return (
                      <li key={label} className="flex items-center gap-4 py-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-cream">
                          <Icon aria-hidden="true" className="size-5 text-terracotta" strokeWidth={1.5} />
                        </span>
                        <span className="font-display text-2xl text-ink">{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-4xl border-t border-line pt-14 text-center">
            <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">{about.positioning.closing}</p>
            <LinkButton href={enquiryPaths.b2b.href} size="lg" className="mt-10">
              Make a business enquiry
            </LinkButton>
          </div>
        </Container>
      </section>

      {/* ---------- Story ---------- */}
      <section aria-labelledby="story-title" className="paper border-y border-line py-20 sm:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* The image stays in view beside the longer story text on large screens. */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <Image
                src={about.story.image.src}
                alt={about.story.image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover object-[60%_center]"
              />
              <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-cream/70" />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="story-title" eyebrow={about.story.eyebrow} title={about.story.title} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
              {about.story.body.map((p, i) => (
                <p key={p.slice(0, 24)} className={i === 0 ? "font-display text-2xl leading-snug text-ink sm:text-3xl" : undefined}>
                  {p}
                </p>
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

      {/* ---------- Founder ---------- */}
      <section aria-labelledby="founder-title" className="bg-cream py-20 sm:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
            <figure className="mx-auto max-w-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-leaf">
                {founder.photo ? (
                  <Image
                    src={founder.photo.src}
                    alt={founder.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 384px"
                    className="object-cover"
                  />
                ) : (
                  // Monogram until a portrait is supplied (about.founder.photo).
                  <div aria-hidden="true" className="flex size-full items-center justify-center">
                    <span className="font-display text-8xl tracking-wide text-gold-light">{founder.initials}</span>
                  </div>
                )}
                <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-gold-light/50" />
              </div>
              <figcaption className="mt-6 text-center">
                <span className="block font-display text-3xl text-ink">{founder.name}</span>
                <span className="mt-1 block text-sm font-medium tracking-eyebrow text-terracotta uppercase">
                  {founder.role}
                </span>
                <span className="mt-1 block text-ink-soft">{founder.company}</span>
                {!founder.photo && (
                  <span className="mt-4 block">
                    <Pending>Founder photo to be supplied</Pending>
                  </span>
                )}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <SectionHeading id="founder-title" eyebrow={founder.eyebrow} title={founder.title} />

            <ul className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6">
              {founder.stats.map((stat) => (
                <li key={stat.value}>
                  <span className="block font-display text-4xl text-chilli">{stat.value}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{stat.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
              {founder.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <p className="mt-10 border-l-2 border-gold pl-6 font-display text-2xl leading-snug text-ink italic sm:text-3xl">
              {founder.closing}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Founder's message ---------- */}
      <section aria-labelledby="message-title" className="relative overflow-hidden bg-leaf py-20 text-cream sm:py-28">
        <LeafSprig className="pointer-events-none absolute -top-8 -right-8 h-80 rotate-[24deg] text-gold-light/15 max-md:hidden" />
        <Container size="narrow" className="relative">
          <Reveal>
            <Eyebrow as="h2" rules="both" tone="light" className="justify-center font-sans">
              <span id="message-title">{founder.message.eyebrow}</span>
            </Eyebrow>
            <figure className="mt-10">
              <Quote aria-hidden="true" className="mx-auto size-10 rotate-180 text-gold-light" strokeWidth={1.25} />
              <blockquote className="mt-8 space-y-6 text-center font-display text-2xl leading-snug text-cream sm:text-3xl">
                {founder.message.paragraphs.map((p, i) => (
                  <p key={p.slice(0, 24)} className={i === founder.message.paragraphs.length - 1 ? "text-gold-light italic" : undefined}>
                    {p}
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-12 flex items-center justify-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center rounded-full border border-gold-light/50 font-display text-xl text-gold-light"
                >
                  {founder.initials}
                </span>
                <span className="text-left">
                  <span className="block font-display text-2xl text-cream">{founder.name}</span>
                  <span className="block text-sm tracking-wide text-cream/75">
                    {founder.role}, {founder.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* ---------- The four elements of the story ---------- */}
      <section aria-labelledby="elements-title" className="paper relative overflow-hidden py-20 sm:py-28">
        <LeafSprig className="pointer-events-none absolute -top-6 -left-6 h-72 -rotate-[18deg] text-olive/15 max-md:hidden" />
        <Container>
          <SectionHeading
            id="elements-title"
            align="center"
            eyebrow={about.storyElements.eyebrow}
            title={about.storyElements.title}
          />
          <ul className="mt-16 grid gap-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {about.storyElements.pillars.map((pillar, i) => {
              const Icon = elementIcons[pillar.icon] ?? Sprout;
              return (
                <li key={pillar.title} className="text-center lg:px-8">
                  <Reveal delay={i * 0.08}>
                    <Icon aria-hidden="true" className="mx-auto size-8 text-terracotta" strokeWidth={1.4} />
                    <h3 className="mt-5 text-3xl text-chilli">{pillar.title}</h3>
                    <p className="mx-auto mt-4 max-w-xs text-ink-soft">{pillar.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ---------- Mission & vision ---------- */}
      <section aria-label="Mission and vision" className="bg-ink py-20 text-cream sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-cream/15">
          {[about.mission, about.vision].map((item, i) => {
            const id = `${item.title.toLowerCase().replace(/\W+/g, "-")}-title`;
            return (
              <Reveal key={item.title} delay={i * 0.1} className={i === 0 ? "lg:pr-16" : "lg:pl-16"}>
                <Eyebrow as="h2" tone="light" className="font-sans">
                  <span id={id}>{item.title}</span>
                </Eyebrow>
                <p className="mt-6 font-display text-2xl leading-snug text-cream sm:text-3xl">{item.body}</p>

                <h3 className="mt-12 font-sans text-xs font-medium tracking-eyebrow text-gold-light uppercase">
                  {item.listTitle}
                </h3>
                {item.listIntro && <p className="mt-3 text-cream/85">{item.listIntro}</p>}
                <ol className="mt-5 divide-y divide-cream/15 border-y border-cream/15">
                  {item.items.map((point, n) => (
                    <li key={point} className="flex gap-5 py-4">
                      <span aria-hidden="true" className="w-7 shrink-0 font-display text-xl leading-snug text-gold-light">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed text-cream/85">{point}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            );
          })}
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
