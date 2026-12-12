/**
 * Homepage copy, kept here so it can be edited without touching layout code.
 *
 * Positioning (from Anuratna's brand brief): an India-based international
 * trading, sourcing, export and import company, beginning with spices and
 * agricultural products. Services, strengths and the trade process are shared
 * with other pages and live in services.js.
 *
 * Copy makes no claims about company history, countries served, volumes,
 * certifications or health benefits. Lines marked REVIEW should be checked by
 * Anuratna before launch.
 */
export const hero = {
  eyebrow: "Sourcing · Export · Import",
  headline: ["From India", "to the World"],
  tagline: "Rooted in India. Trusted Worldwide.",
  intro:
    "Anuratna is an India-based trading company. We source, export and import with care, beginning with spices and agricultural products.",
  primaryCta: { label: "What We Do", href: "/what-we-do" },
  secondaryCta: { label: "Discover Our Story", href: "/about" },
  image: {
    src: "/images/hero/ginger-garlic-chilli.webp",
    width: 1376,
    height: 768,
    alt: "Fresh ginger root with sliced ginger, whole garlic bulbs and cloves, and dried red chillies spilling from a jute sack",
  },
  highlights: [
    { icon: "sprout", label: "Grassroots Sourcing in India" },
    { icon: "badge", label: "Quality-Focused Supply" },
    { icon: "globe", label: "Global Trade Partner" },
  ],
};

export const intro = {
  eyebrow: "Welcome to Anuratna",
  title: "A global trade partner, rooted in India.",
  body: [
    "Anuratna Global Exports and Imports connects buyers around the world with quality products from India, and helps businesses in India source what they need from abroad.",
    "Our first categories are spices and agricultural products. Behind every order are grassroots connections across India, quality-focused sourcing and a professionally managed supply chain. That same foundation lets us grow into new categories alongside our partners.",
  ],
};

export const servicesIntro = {
  eyebrow: "What We Do",
  title: "Sourcing, export and import, managed end to end",
  intro: "One partner from the first enquiry to the final delivery.",
  cta: { label: "More about what we do", href: "/what-we-do" },
};

export const featured = {
  eyebrow: "What We Trade",
  title: "Spices and agricultural products",
  intro:
    "We are starting with spices and agricultural products, and we are built to add more categories. Our spice range begins with three single-ingredient powders.",
};

// A shortened version of Anuratna's own "Our Story" copy; the full text is in
// about.js. Keep the two in step.
export const story = {
  eyebrow: "Our Story",
  title: "From Local Roots to Global Opportunities",
  body: [
    "Anuratna Global Exports and Imports was founded with a vision to bridge the gap between local producers and international markets.",
    "We combine strong local sourcing relationships with international supply chain expertise: introducing carefully sourced Indian products to buyers across the world, and bringing quality products and new business opportunities from international markets to India.",
  ],
  quote: "Grassroots in India. Global in reach.",
  cta: { label: "Discover Our Story", href: "/about" },
  // Used when NEXT_PUBLIC_STORY_VIDEO_URL is set (see .env.example).
  image: {
    src: "/images/story/our-story.webp",
    width: 1024,
    height: 1024,
    alt: "Whole ginger, garlic bulbs and dried red chillies beside heaps of ginger, garlic and red chilli powder, with wooden spoons",
  },
  video: { title: "The Anuratna story" },
};

export const strengthsIntro = {
  eyebrow: "Why Anuratna",
  title: "A partner you can build a supply chain on",
  intro:
    "What sets us apart is how we work: close to the source in India, focused on quality, and organised from the first order to the last delivery.",
  cta: { label: "Our approach to quality", href: "/quality" },
};

export const journey = {
  eyebrow: "How We Work",
  title: "From source to shipment",
};

export const journalPreview = {
  eyebrow: "Recipes & Spice Journal",
  title: "Stories from the spice kitchen",
  cta: { label: "Visit the journal", href: "/journal" },
};

export const enquiry = {
  eyebrow: "Work with us",
  title: "Let’s talk about what you need to source",
  paths: [
    {
      audience: "For businesses",
      title: "Sourcing, export & import",
      body: "Importers, distributors, wholesalers, food manufacturers, retailers and private-label businesses, in India and worldwide: tell us what you need.",
      cta: { label: "Make a business enquiry", href: "/contact?type=b2b" },
    },
    {
      audience: "Everyone else",
      title: "Product & general questions",
      body: "Questions about our products, our retail packs or Anuratna itself? We’re happy to help.",
      cta: { label: "Send us a message", href: "/contact?type=b2c" },
    },
  ],
};
