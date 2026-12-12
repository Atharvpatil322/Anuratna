import Hero from "@/components/home/Hero";
import BrandIntro from "@/components/home/BrandIntro";
import TradeServices from "@/components/home/TradeServices";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandStory from "@/components/home/BrandStory";
import JournalPreview from "@/components/home/JournalPreview";
import FarmerConnections from "@/components/sections/FarmerConnections";
import NumberedPoints from "@/components/sections/NumberedPoints";
import ProcessSteps from "@/components/sections/ProcessSteps";
import EnquiryBand from "@/components/sections/EnquiryBand";
import { enquiry, journey, strengthsIntro } from "@/content/home";
import { strengths, tradeProcess } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  absoluteTitle: "Anuratna Global Exports and Imports — Sourcing, Export & Import from India",
  description:
    "India-based trading, sourcing, export and import company. Spices and agricultural products, sourced through grassroots connections for buyers worldwide.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FarmerConnections />
      <TradeServices />
      <FeaturedProducts />
      <NumberedPoints id="strengths-title" {...strengthsIntro} points={strengths} className="paper" />
      <ProcessSteps id="journey-title" {...journey} steps={tradeProcess} className="bg-cream" />
      <BrandStory />
      <JournalPreview />
      <EnquiryBand {...enquiry} />
    </>
  );
}
