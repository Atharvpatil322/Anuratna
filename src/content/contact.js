/** Contact page options. */
export const enquiryPathways = {
  b2b: {
    value: "b2b",
    label: "Business enquiry",
    description: "Sourcing, export, import, wholesale, distribution and partnerships.",
    types: [
      { value: "sourcing", label: "Sourcing / procurement" },
      { value: "export", label: "Export (buying from India)" },
      { value: "import", label: "Import into India" },
      { value: "wholesale", label: "Wholesale / bulk supply" },
      { value: "distribution", label: "Distribution" },
      { value: "partnership", label: "Partnership / supplier" },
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
