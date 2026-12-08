/** Contact page options. */
export const enquiryPathways = {
  b2b: {
    value: "b2b",
    label: "Business enquiry",
    description: "Wholesale, export & import, distribution, partnerships and food-service supply.",
    types: [
      { value: "wholesale", label: "Wholesale / bulk supply" },
      { value: "export", label: "Export / import" },
      { value: "distribution", label: "Distribution" },
      { value: "partnership", label: "Partnership" },
      { value: "product", label: "Product information" },
      { value: "general", label: "General enquiry" },
    ],
  },
  b2c: {
    value: "b2c",
    label: "Personal enquiry",
    description: "Questions about our spices, where to buy, or anything else.",
    types: [
      { value: "product", label: "Product question" },
      { value: "retail", label: "Where to buy" },
      { value: "general", label: "General enquiry" },
    ],
  },
};

export const businessTypes = [
  "Restaurant / catering",
  "Retailer / grocery store",
  "Distributor / wholesaler",
  "Food manufacturer",
  "Exporter / importer",
  "Other",
];
