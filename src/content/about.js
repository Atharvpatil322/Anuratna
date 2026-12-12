/**
 * About Us copy.
 *
 * Positioning (from Anuratna's brand brief): an India-based international
 * trading, sourcing, export and import company, beginning with spices and
 * agricultural products.
 *
 * NOT INVENTED: founding year, sourcing regions, partner counts and company
 * history are left as `null` and render as placeholders until Anuratna
 * supplies them.
 *
 * REVIEW: `story`, `values`, `mission` and `vision` are brand-voice drafts
 * written from the positioning brief. Anuratna should approve or replace them.
 */
export const about = {
  header: {
    eyebrow: "About Us",
    title: "An Indian trade partner for the world",
    intro:
      "Anuratna Global Exports and Imports is an India-based international trading, sourcing, export and import company. We begin with spices and agricultural products, and we are built to grow into new categories.",
  },

  story: {
    eyebrow: "Our Story",
    title: "Where grassroots sourcing meets global trade",
    image: {
      src: "/images/about/our-story-kitchen.webp",
      alt: "A rustic Indian kitchen: ginger, garlic and dried red chillies on a wooden table beside a stone mortar and brass spice tins",
    },
    body: [
      "India grows an extraordinary range of spices and agricultural products, and much of it starts with small farms and local processors. Reaching that supply reliably takes relationships on the ground.",
      "Anuratna was founded to bridge that gap. We combine grassroots connections in India with professional supply chain management, so buyers in India and abroad can source with confidence.",
      "We started with spices and agricultural products. The same approach will carry us into new categories: quality-focused sourcing, careful handling and honest communication.",
    ],
    founders: "Swapnil Bambale, Founder & CEO",
    location: "Pune, Maharashtra, India",
    categories: "Spices & Agricultural Products",
    // To be supplied by Anuratna:
    foundingYear: null,
    sourcing: null,
  },

  values: {
    eyebrow: "What We Stand For",
    title: "Rooted. Reliable. Quality-focused.",
    pillars: [
      {
        title: "Rooted",
        body: "Grassroots connections with growers, processors and suppliers across India keep us close to the source of everything we trade.",
      },
      {
        title: "Reliable",
        body: "Professional supply chain management, clear communication and commitments we keep, so partners can plan around us.",
      },
      {
        title: "Quality-focused",
        body: "Quality guides every sourcing decision, from the suppliers we choose to the specifications we agree with each buyer.",
      },
    ],
  },

  mission: {
    title: "Our Mission",
    body: "To connect businesses worldwide with quality products from India: sourced at the grassroots, managed professionally and delivered reliably.",
  },
  vision: {
    title: "Our Vision",
    body: "To be a trusted global trade partner from India, growing from spices and agricultural products into a wider range of categories without losing the care that defines us.",
  },
};
