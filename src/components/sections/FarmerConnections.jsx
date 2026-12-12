import { BadgeCheck, CalendarDays, Eye, HandCoins, HeartHandshake, MapPin, Search, Sprout } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import { farmerConnections as content } from "@/content/services";

const icons = {
  origin: MapPin,
  cultivation: Sprout,
  season: CalendarDays,
  opportunity: Search,
  transparency: Eye,
  quality: BadgeCheck,
  pricing: HandCoins,
  community: HeartHandshake,
};

function PointList({ intro, items }) {
  return (
    <div>
      <p className="text-lg leading-relaxed text-cream/85">{intro}</p>
      <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map(({ icon, label }) => {
          const Icon = icons[icon] ?? Sprout;
          return (
            <li key={label} className="flex items-start gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold-light/40">
                <Icon aria-hidden="true" className="size-5 text-gold-light" strokeWidth={1.5} />
              </span>
              <span className="pt-2 leading-snug text-cream">{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Anuratna's core differentiator: relationships with local farmers and
 * regional producers. A deep leaf-green band (the logo's green) so it stands
 * apart from the surrounding sections.
 *
 * @param {{ cta?: { label, href } | null }} props  Pass `cta={null}` to hide the button.
 */
export default function FarmerConnections({ cta = { label: "See how we work", href: "/what-we-do" } }) {
  const [line1, line2] = content.title;

  return (
    <section
      id="farmer-connections"
      aria-labelledby="farmers-title"
      className="relative scroll-mt-20 overflow-hidden bg-leaf py-20 text-cream sm:py-28"
    >
      <LeafSprig className="pointer-events-none absolute -top-8 -right-8 h-80 rotate-[24deg] text-gold-light/15 max-md:hidden" />
      <LeafSprig className="pointer-events-none absolute -bottom-10 -left-8 h-72 -rotate-[150deg] text-gold-light/10 max-md:hidden" />

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
          <h2 id="farmers-title" className="mt-5 text-5xl leading-[1.02] text-cream sm:text-6xl">
            {line1} <span className="block text-gold-light italic">{line2}</span>
          </h2>
          <p className="mt-8 font-display text-2xl leading-snug text-cream sm:text-3xl">{content.lead}</p>
          <p className="mt-6 text-lg leading-relaxed text-cream/85">{content.closing}</p>
          {cta && (
            <LinkButton href={cta.href} variant="light" size="lg" className="mt-10">
              {cta.label}
            </LinkButton>
          )}
        </Reveal>

        <div className="space-y-12 lg:col-span-6 lg:col-start-7 lg:border-l lg:border-cream/15 lg:pl-16">
          <Reveal delay={0.08}>
            <PointList {...content.understand} />
          </Reveal>
          <div aria-hidden="true" className="h-px bg-cream/15" />
          <Reveal delay={0.16}>
            <PointList {...content.aims} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
