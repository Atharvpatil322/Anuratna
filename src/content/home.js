/**
 * Homepage copy, kept here so it can be edited without touching layout code.
 *
 * Copy is brand positioning only. It makes no claims about company history,
 * sourcing locations, farmer partnerships, certifications or health benefits.
 * Lines marked REVIEW should be checked by Anuratna before launch.
 */
export const hero = {
  eyebrow: "Premium Indian Spices",
  headline: ["A Story in", "Every Spice"],
  tagline: "Pure. Natural. Authentic.",
  intro:
    "Discover the heritage and flavour of Anuratna’s ginger, garlic and red chilli powders — for home kitchens and food businesses alike.",
  primaryCta: { label: "Explore Our Products", href: "/products" },
  secondaryCta: { label: "Discover Our Story", href: "/about" },
  image: {
    src: "/images/hero/ginger-garlic-chilli.webp",
    width: 1376,
    height: 768,
    alt: "Fresh ginger root with sliced ginger, whole garlic bulbs and cloves, and dried red chillies spilling from a jute sack",
  },
  // Taken from the approved homepage reference design.
  highlights: [
    { icon: "leaf", label: "Natural Ingredients" },
    { icon: "badge", label: "Premium Quality" },
    { icon: "lotus", label: "Rooted in Indian Heritage" },
  ],
};

export const intro = {
  eyebrow: "Welcome to Anuratna",
  title: "Three spices. Countless stories.",
  body: [
    "Ginger, garlic and red chilli sit at the heart of Indian cooking — in tadkas and marinades, chutneys and curries, from everyday dal to festive feasts.",
    "Anuratna brings these three essentials to you as ready-to-use powders, so their flavour is always within easy reach — whether you are cooking for your family or sourcing for a restaurant, a retail shelf or a distribution network, in India or overseas.",
  ],
};

export const featured = {
  eyebrow: "Our Spices",
  title: "Three essentials of the Indian kitchen",
  intro: "Each Anuratna pack holds a single ingredient, clearly labelled — nothing more to it.",
};

// REVIEW: brand-voice storytelling; replace or extend with Anuratna's own story.
export const story = {
  eyebrow: "Our Story",
  title: "Rooted in the flavours of India",
  body: [
    "Every spice carries a story — of the land it grows in, the season it is harvested, and the generations of cooks who have trusted it to bring a dish to life.",
    "Anuratna exists to honour that story and to bring it, simply and honestly, to your kitchen.",
  ],
  quote: "Rooted in India. Trusted Worldwide.",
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

// Each point is supported by what is printed on the supplied packaging.
export const quality = {
  eyebrow: "Quality First",
  title: "Honest spices, clearly labelled",
  intro:
    "Good cooking starts with knowing exactly what goes into the pot. That is why every Anuratna pack keeps things simple and transparent.",
  points: [
    {
      title: "Single ingredient",
      body: "Each powder lists just one ingredient — ginger, garlic or red chilli.",
    },
    {
      title: "Product of India",
      body: "Our spices are a product of India, as stated on every pack.",
    },
    {
      title: "Clear labelling",
      body: "Ingredient, origin and net weight are printed plainly on the front of the pack.",
    },
  ],
  cta: { label: "Our approach to quality", href: "/quality" },
};

// REVIEW: generic stages that every spice powder goes through. Replace with
// Anuratna's verified process (and add detail) once it is confirmed.
export const journey = {
  eyebrow: "From Field to Kitchen",
  title: "The journey of a spice",
  steps: [
    { title: "Grown", body: "Ginger, garlic and red chillies are cultivated and harvested." },
    { title: "Cleaned & dried", body: "The harvest is cleaned and dried, ready for grinding." },
    { title: "Ground", body: "Dried spices are ground into ready-to-use powders." },
    { title: "Packed", body: "Powders are packed and labelled with ingredient and origin." },
    { title: "Shared", body: "Ready for home kitchens, retailers and food businesses." },
  ],
};

export const journalPreview = {
  eyebrow: "Recipes & Spice Journal",
  title: "Stories from the spice kitchen",
  cta: { label: "Visit the journal", href: "/journal" },
};

export const enquiry = {
  eyebrow: "Work with us",
  title: "Let’s bring Anuratna to your table",
  paths: [
    {
      audience: "For businesses",
      title: "Wholesale, export & partnerships",
      body: "Importers, distributors, retailers, restaurants and food manufacturers — in India and worldwide — tell us what you need.",
      cta: { label: "Make a business enquiry", href: "/contact?type=b2b" },
    },
    {
      audience: "For home kitchens",
      title: "Product questions & retail enquiries",
      body: "Questions about our spices, or where to find them? We’re happy to help.",
      cta: { label: "Send us a message", href: "/contact?type=b2c" },
    },
  ],
};
