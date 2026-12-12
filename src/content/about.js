/**
 * About Us copy.
 *
 * Positioning (from Anuratna's brand brief): an India-based international
 * trading, sourcing, export and import company, beginning with spices and
 * agricultural products.
 *
 * `story.body` is Anuratna's own "Our Story" copy (brand brief, section 3),
 * used as supplied. `storyElements` presents the four elements the brief
 * says the story must communicate. `mission` and `vision` are drawn from the
 * same copy.
 *
 * NOT INVENTED: founding year, sourcing regions, partner counts and company
 * history are left as `null` and render as placeholders until Anuratna
 * supplies them.
 *
 * REVIEW: `header.intro` and the `storyElements` descriptions are drafts
 * written from the brief. Anuratna should approve or replace them.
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
    title: "From Local Roots to Global Opportunities",
    image: {
      src: "/images/about/our-story-kitchen.webp",
      alt: "A rustic Indian kitchen: ginger, garlic and dried red chillies on a wooden table beside a stone mortar and brass spice tins",
    },
    // Supplied by Anuratna. Keep wording as approved.
    body: [
      "Anuratna Global Exports and Imports was founded with a vision to bridge the gap between local producers and international markets.",
      "India is home to an extraordinary diversity of agricultural products, traditional farming knowledge and regional specialties. However, many local producers face challenges in accessing international buyers, understanding global quality expectations and participating in international trade.",
      "Anuratna aims to bridge this gap by combining strong local sourcing relationships with international supply chain expertise.",
      "Through our export operations, we aim to introduce carefully sourced Indian products to buyers across the world. Through our import operations, we seek to bring quality products and new business opportunities from international markets to India.",
      "Our journey begins with spices and agricultural products, with a long-term ambition to build a diversified global trading company that creates value for farmers, producers, suppliers and customers across borders.",
    ],
    founders: "Swapnil Bambale, Founder & CEO",
    location: "Pune, Maharashtra, India",
    categories: "Spices & Agricultural Products",
    // To be supplied by Anuratna:
    foundingYear: null,
    sourcing: null,
  },

  /** The four elements the story communicates (brand brief, section 3). */
  storyElements: {
    eyebrow: "What Shapes Us",
    title: "Local roots, global reach",
    pillars: [
      {
        icon: "roots",
        title: "Indian Roots",
        body: "We are based in India and understand its local markets, regional specialties and the traditional farming knowledge behind them.",
      },
      {
        icon: "producers",
        title: "Farmers & Producers",
        body: "Strong local sourcing relationships connect us with farmers and producers, and help them reach international buyers.",
      },
      {
        icon: "supply",
        title: "Supply Chain Expertise",
        body: "International sourcing and supply chain management turn local supply into trade that meets global quality expectations.",
      },
      {
        icon: "trade",
        title: "Exports & Imports",
        body: "We export carefully sourced Indian products to the world, and bring quality products and new opportunities to India.",
      },
    ],
  },

  mission: {
    title: "Our Mission",
    body: "To bridge the gap between local producers and international markets, combining strong local sourcing relationships with international supply chain expertise.",
  },
  vision: {
    title: "Our Vision",
    body: "To build a diversified global trading company that creates value for farmers, producers, suppliers and customers across borders.",
  },
};
