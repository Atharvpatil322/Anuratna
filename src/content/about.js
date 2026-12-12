/**
 * About Us copy.
 *
 * Positioning (from Anuratna's brand brief): an India-based international
 * trading, sourcing, export and import company, beginning with spices and
 * agricultural products.
 *
 * `story.body` is Anuratna's own "Our Story" copy (brand brief, section 3),
 * used as supplied. `storyElements` presents the four elements the brief
 * says the story must communicate.
 *
 * NOT INVENTED: founding year, sourcing regions, partner counts and company
 * history are left as `null` and render as placeholders until Anuratna
 * supplies them.
 *
 * REVIEW: the `positioning.title` heading and the `storyElements` descriptions are drafts
 * written from the brief. Anuratna should approve or replace them.
 */
export const about = {
  // `header` and `positioning` are Anuratna's own "About Us – Company
  // Positioning" copy (brand brief, section 5), used as supplied. The
  // structured approach (sentence 2) is also listed as four points.
  header: {
    eyebrow: "About Us",
    title: "Your Global Sourcing and Trading Partner",
    intro:
      "Anuratna Global Exports and Imports is an India-based international trading company specializing in product sourcing, exports, imports and supply chain management.",
  },

  positioning: {
    eyebrow: "Who We Are",
    title: "Connecting global buyers with reliable producers",
    body: [
      "We work towards connecting global buyers with reliable producers and suppliers through a structured approach to sourcing, quality assurance, commercial management and logistics coordination.",
      "Our initial focus is on Indian spices and agricultural products, with plans to progressively expand into additional food and non-food product categories based on international market demand.",
      "With a combination of local sourcing knowledge and global industry experience, Anuratna is committed to building transparent, dependable and mutually beneficial trade relationships.",
    ],
    approach: {
      title: "Our structured approach",
      items: [
        { icon: "sourcing", label: "Sourcing" },
        { icon: "quality", label: "Quality assurance" },
        { icon: "commercial", label: "Commercial management" },
        { icon: "logistics", label: "Logistics coordination" },
      ],
    },
    closing:
      "Whether you are an importer, distributor, wholesaler, food manufacturer, retailer or private-label business, we aim to become your trusted partner in international trade.",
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
    location: "Pune, Maharashtra, India",
    categories: "Spices & Agricultural Products",
    // To be supplied by Anuratna:
    foundingYear: null,
    sourcing: null,
  },

  /**
   * Founder profile and story (brand brief, section 6). `body` and `closing`
   * are Anuratna's own copy, used as supplied (one grammar fix: "a
   * fast-growing American startups" now reads "fast-growing American
   * startups"). Organisation names appear as plain text only, without logos.
   */
  founder: {
    eyebrow: "Our Founder",
    title: "The Vision Behind Anuratna",
    name: "Swapnil Bambale",
    role: "Founder & CEO",
    company: "Anuratna Global Exports and Imports",
    // No portrait for now, and no placeholder is shown. To add one later:
    // { src: "/images/about/swapnil-bambale.webp", alt: "Swapnil Bambale, Founder & CEO of Anuratna" }
    photo: null,
    stats: [
      { value: "9+ years", label: "of professional experience" },
      { value: "India & USA", label: "Experience across two markets" },
    ],
    body: [
      "Swapnil Bambale founded Anuratna with a passion for international trade, entrepreneurship and creating global opportunities for Indian products.",
      "With over nine years of professional experience across India and the United States, Swapnil brings expertise in strategic sourcing, global supply chain management, supplier development, commercial negotiations and international business operations.",
      "His professional journey includes working with globally recognized organizations such as Tesla, Lucid Motors and Bharat Petroleum, along with the experience of working in fast-growing American startups.",
      "Having worked in highly demanding global supply chain environments, Swapnil recognized the opportunity to apply international sourcing standards, structured supplier development practices and commercial discipline to India’s agricultural and trading ecosystem.",
    ],
    closing: "His ambition is driven by a desire to build a business that connects local opportunities with global markets.",

    // Founder's message, in Swapnil's own words (brand brief, section 6).
    message: {
      eyebrow: "A Message from Our Founder",
      paragraphs: [
        "Having worked across India and the United States, I have witnessed the importance of quality, trust, transparency and strong supplier relationships in global business.",
        "India has tremendous potential to serve international markets. Through Anuratna, my vision is to combine our local strengths with global business practices and create meaningful opportunities for farmers, producers and business partners.",
        "I want Anuratna to become a name that customers worldwide associate with reliability, integrity and long-term partnerships.",
      ],
    },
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

  // Mission and vision statements and their lists are Anuratna's own copy
  // (brand brief, "Our Mission" and "Our Vision"), used as supplied.
  mission: {
    title: "Our Mission",
    body: "To connect local producers and global markets through ethical sourcing, consistent quality, transparent trade practices and reliable supply chain solutions, while creating sustainable value for our customers, suppliers and farming communities.",
    listTitle: "Supporting mission pillars",
    listIntro: null,
    items: [
      "Enable Indian farmers and producers to access international opportunities.",
      "Deliver products that meet customer-specific quality requirements.",
      "Build dependable and transparent supply chains.",
      "Offer commercially competitive sourcing solutions.",
      "Develop long-term relationships across international markets.",
      "Create value through both exports and imports.",
    ],
  },
  vision: {
    title: "Our Vision",
    body: "To become a globally trusted and diversified international trading company, connecting businesses, products and opportunities across borders while contributing to the growth of Indian producers and the global trade ecosystem.",
    listTitle: "Long-term strategic ambition",
    listIntro: "Anuratna aims to:",
    items: [
      "Establish a strong presence across international markets.",
      "Develop a diversified export and import portfolio.",
      "Build a dependable network of farmers, manufacturers and suppliers.",
      "Become a preferred sourcing partner for international businesses.",
      "Create long-term economic opportunities for local communities.",
      "Build a globally recognized Indian enterprise founded on integrity and excellence.",
    ],
  },
};
