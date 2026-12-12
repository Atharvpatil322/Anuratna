import { Globe, Route, Ship, Sprout } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";

const icons = { sprout: Sprout, ship: Ship, globe: Globe, route: Route };

/**
 * Anuratna's services (sourcing, export, import, supply chain) as a grid of
 * icon, title and description. Content comes from `services` in services.js.
 *
 * @param {{ services: { slug, icon, title, body }[], className, headingLevel }} props
 */
export default function ServiceGrid({ services, className, headingLevel: Heading = "h3" }) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {services.map((service, i) => {
        const Icon = icons[service.icon] ?? Sprout;
        return (
          <li key={service.slug} id={service.slug} className="scroll-mt-28">
            <Reveal delay={i * 0.08} className="h-full border-t-2 border-gold pt-7">
              <Icon aria-hidden="true" className="size-8 text-terracotta" strokeWidth={1.4} />
              <Heading className="mt-5 text-3xl">{service.title}</Heading>
              <p className="mt-3 leading-relaxed text-ink-soft">{service.body}</p>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
