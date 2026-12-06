/**
 * Quality & Certifications content.
 *
 * Only verifiable statements are made (what is printed on the packaging).
 * Certifications are data-driven: they appear only once Anuratna supplies
 * them. Until then a placeholder is shown (or the section is hidden when
 * `site.showPlaceholders` is false).
 */
export const quality = {
  header: {
    eyebrow: "Quality & Certifications",
    title: "Quality you can read on the label",
    intro:
      "We believe quality starts with transparency. Here is what you can verify on every Anuratna pack today — and where our certifications will be published.",
  },

  /**
   * Certifications held by Anuratna. Add only certifications that are current
   * and verifiable. Example entry:
   * { name: "", issuer: "", number: "", validUntil: "", documentUrl: "" }
   */
  certifications: [],

  label: {
    eyebrow: "On every pack",
    title: "What our label tells you",
    items: [
      { term: "Ingredient", detail: "The single spice inside — ginger, garlic or red chilli." },
      { term: "Hindi name", detail: "Sonth, Lahsun or Lal Mirch, as the spice is known in Indian kitchens." },
      { term: "Origin", detail: "Product of India." },
      { term: "Net weight", detail: "200 g on our retail pack." },
    ],
  },
};
