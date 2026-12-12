/**
 * What Anuratna does as a trading company: its services, how an order moves,
 * who it works with and why buyers partner with it. Shared by the homepage,
 * the What We Do page and the About page.
 *
 * Source: Anuratna's brand positioning brief. Anuratna is an India-based
 * international trading, sourcing, export and import company. It has
 * grassroots connections in India, professional supply chain management
 * expertise and quality-focused sourcing. Spices and agricultural products
 * are its first categories, and it is built to expand into more.
 *
 * NOT INVENTED: no countries served, volumes, partner counts, years in
 * business or certifications. Add those only once Anuratna confirms them.
 *
 * REVIEW: the wording below is a draft written from the brief. The process
 * steps describe a typical export order. Anuratna should confirm they match
 * how it actually works.
 */

/** `icon` names map to Lucide icons in the components that render them. */
export const services = [
  {
    slug: "sourcing",
    icon: "sprout",
    title: "Sourcing",
    body: "We find and secure the products you need through grassroots connections with growers, processors and suppliers across India, matched to your specification.",
  },
  {
    slug: "export",
    icon: "ship",
    title: "Export",
    body: "We supply Indian products to importers, distributors, wholesalers and food businesses overseas, and manage each order from enquiry to shipment.",
  },
  {
    slug: "import",
    icon: "globe",
    title: "Import",
    body: "We help businesses in India bring in the products they need, with the same care over sourcing, quality and logistics.",
  },
  {
    slug: "supply-chain",
    icon: "route",
    title: "Supply chain management",
    body: "Procurement, quality checks, packing, documentation and logistics are coordinated professionally, so you deal with one accountable partner.",
  },
];

/** Why buyers partner with Anuratna: the brief's positioning, point by point. */
export const strengths = [
  {
    title: "Grassroots connections in India",
    body: "Working relationships with growers, processors and suppliers across India give us dependable access to produce at its source.",
  },
  {
    title: "Quality-focused sourcing",
    body: "Quality guides every sourcing decision, from the suppliers we choose to the specifications we agree before an order is placed.",
  },
  {
    title: "Professional supply chain management",
    body: "Orders are planned and followed from procurement to delivery, with clear communication at every stage.",
  },
  {
    title: "A reliable, long-term partner",
    body: "We aim to be a partner you can plan around: consistent supply, honest information and commitments we keep.",
  },
  {
    title: "Built to grow with you",
    body: "We begin with spices and agricultural products, and we are building the capability to source across more categories as our partners’ needs grow.",
  },
];

/** How an order moves. REVIEW: a typical export order; confirm with Anuratna. */
export const tradeProcess = [
  { title: "Understand", body: "We start with your product, specification, quantity, packaging and destination." },
  { title: "Source", body: "We secure supply through our network of growers, processors and suppliers in India." },
  { title: "Check", body: "Product is checked against the agreed specification before it is packed." },
  { title: "Pack & document", body: "Goods are packed to your requirements and the shipping documents are prepared." },
  { title: "Deliver", body: "We coordinate logistics through to delivery and keep you informed along the way." },
];

/** Businesses Anuratna works with. */
export const audiences = [
  "Importers and distributors",
  "Wholesalers and traders",
  "Food manufacturers and processors",
  "Retailers and supermarket chains",
  "Restaurants, caterers and food service",
  "Businesses in India sourcing from abroad",
];
