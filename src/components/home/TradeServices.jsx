import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import ServiceGrid from "@/components/sections/ServiceGrid";
import { servicesIntro } from "@/content/home";
import { services } from "@/content/services";

/** Homepage overview of what Anuratna does, linking to the What We Do page. */
export default function TradeServices() {
  return (
    <section aria-labelledby="services-title" className="paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={servicesIntro.eyebrow}
          id="services-title"
          title={servicesIntro.title}
          intro={servicesIntro.intro}
        />
        <ServiceGrid services={services} className="mt-16" />
        <div className="mt-16 text-center">
          <LinkButton href={servicesIntro.cta.href} variant="secondary">
            {servicesIntro.cta.label}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
