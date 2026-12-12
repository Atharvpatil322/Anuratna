/**
 * Quality & Certifications content.
 *
 * `approach` restates the brand brief's "quality-focused sourcing" in plain
 * terms. REVIEW: Anuratna should confirm each point describes how it works.
 * Everything else is verifiable (what is printed on the packaging).
 * Certifications are data-driven: they appear only once Anuratna supplies
 * them. Until then a placeholder is shown (or the section is hidden when
 * `site.showPlaceholders` is false).
 */
export const quality = {
  header: {
    eyebrow: "Quality & Certifications",
    title: "Quality, from the source",
    intro:
      "Quality-focused sourcing is at the centre of how Anuratna works. Here is how we approach it, what you can verify on our packs today, and where our certifications will be published.",
  },

  approach: {
    eyebrow: "Our Approach",
    title: "How we think about quality",
    points: [
      {
        title: "Quality starts at the source",
        body: "We work with growers, processors and suppliers we know, so quality is considered before an order is placed, not after.",
      },
      {
        title: "Specifications agreed up front",
        body: "For business orders, the product specification and packaging are agreed with the buyer before sourcing begins.",
      },
      {
        title: "Transparent information",
        body: "We share specifications and supporting documents on request, and our retail packs are clearly labelled.",
      },
    ],
  },

  /**
   * Certifications held by Anuratna. Add only certifications that are current
   * and verifiable. Example entry:
   * { name: "", issuer: "", number: "", validUntil: "", documentUrl: "" }
   */
  certifications: [],

  label: {
    eyebrow: "On our spice packs",
    title: "What our label tells you",
    items: [
      { term: "Ingredient", detail: "The single spice inside — ginger, garlic or red chilli." },
      { term: "Hindi name", detail: "Sonth, Lahsun or Lal Mirch, as the spice is known in Indian kitchens." },
      { term: "Origin", detail: "Product of India." },
      { term: "Net weight", detail: "200 g on our retail pack." },
    ],
  },
};
