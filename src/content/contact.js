/**
 * Contact page options.
 *
 * The form covers all of Anuratna's current and future activities (sourcing,
 * export, import, private label, supplier partnerships) and any product, not
 * only the listed range: visitors can pick a listed product or category, or
 * describe anything else in "Other products or requirements".
 */
export const enquiryPathways = {
  b2b: {
    value: "b2b",
    label: "Business enquiry",
    description: "Sourcing, export, import, wholesale, private label and partnerships, for any product.",
    types: [
      { value: "sourcing", label: "Sourcing / procurement (any product)" },
      { value: "export", label: "Export (buying from India)" },
      { value: "import", label: "Import into India" },
      { value: "wholesale", label: "Wholesale / bulk supply" },
      { value: "distribution", label: "Distribution" },
      { value: "private-label", label: "Private label / custom packaging" },
      { value: "supplier", label: "Become a supplier or producer partner" },
      { value: "partnership", label: "Other business partnership" },
      { value: "product", label: "Product information" },
      { value: "general", label: "General enquiry" },
    ],
  },
  b2c: {
    value: "b2c",
    label: "Personal enquiry",
    description: "Questions about our products, our retail packs, or anything else.",
    types: [
      { value: "product", label: "Product question" },
      { value: "retail", label: "Where to buy" },
      { value: "general", label: "General enquiry" },
    ],
  },
};

export const businessTypes = [
  "Importer / distributor",
  "Wholesaler / trader",
  "Food manufacturer / processor",
  "Retailer / supermarket",
  "Private-label business",
  "Restaurant / catering",
  "Grower / supplier",
  "Other",
];
