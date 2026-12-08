import Hero from "@/components/home/Hero";
import BrandIntro from "@/components/home/BrandIntro";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandStory from "@/components/home/BrandStory";
import QualityHighlights from "@/components/home/QualityHighlights";
import ProductJourney from "@/components/home/ProductJourney";
import JournalPreview from "@/components/home/JournalPreview";
import EnquiryBand from "@/components/sections/EnquiryBand";
import { enquiry } from "@/content/home";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  absoluteTitle: "Anuratna — Premium Indian Ginger, Garlic & Chilli Powders",
  description:
    "Anuratna offers ginger, garlic and red chilli powders — premium Indian spices for home kitchens, food businesses and importers worldwide. Enquire today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FeaturedProducts />
      <BrandStory />
      <QualityHighlights />
      <ProductJourney />
      <JournalPreview />
      <EnquiryBand {...enquiry} />
    </>
  );
}
