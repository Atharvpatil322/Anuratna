import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotifList from "@/components/ui/MotifList";
import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import ServiceGrid from "@/components/sections/ServiceGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FarmerConnections from "@/components/sections/FarmerConnections";
import NumberedPoints from "@/components/sections/NumberedPoints";
import EnquiryBand from "@/components/sections/EnquiryBand";
import CategoryList from "@/components/products/CategoryList";
import { createMetadata } from "@/lib/seo";
import { audiences, services, strengths, tradeProcess } from "@/content/services";
import { enquiry } from "@/content/home";

export const metadata = createMetadata({
  title: "What We Do — Sourcing, Export & Import",
  description:
    "Anuratna sources, exports and imports with care: grassroots connections in India, quality-focused sourcing and professionally managed supply chains.",
  path: "/what-we-do",
});

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "What We Do", href: "/what-we-do" }]}
        eyebrow="What We Do"
        title="Sourcing, export & import from India"
        intro="Anuratna is an international trading company based in India. We source products at the grassroots, manage the supply chain professionally and deliver to businesses in India and around the world."
      />

      {/* ---------- Services ---------- */}
      <section aria-labelledby="services-title" className="bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading id="services-title" eyebrow="Our Services" title="One partner, end to end" />
          <ServiceGrid services={services} className="mt-14 lg:grid-cols-2 lg:gap-x-16" />
        </Container>
      </section>

      <FarmerConnections cta={null} />

      <ProcessSteps id="process-title" eyebrow="How We Work" title="From source to shipment" steps={tradeProcess} />

      {/* ---------- Who we work with + what we trade ---------- */}
      <section aria-labelledby="audiences-title" className="bg-cream py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading id="audiences-title" eyebrow="Who We Work With" title="Businesses that need a dependable supply" />
            <MotifList items={audiences} className="mt-8" />
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading eyebrow="What We Trade" title="Our product categories" />
            <CategoryList className="mt-10" />
          </div>
        </Container>
      </section>

      <NumberedPoints id="strengths-title" eyebrow="Why Anuratna" title="Why partners choose us" points={strengths} className="paper" />

      <EnquiryBand {...enquiry} waveFrom="paper" />
    </>
  );
}
