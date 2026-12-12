/**
 * Product catalogue.
 *
 * FACTS vs DESCRIPTION
 * - Stated as Anuratna facts: only what is printed on the supplied packaging
 *   (single ingredient, Product of India, NET WT. 200 g) or confirmed by
 *   Anuratna.
 * - `flavour`, `summary`, `description`, uses and tips are general culinary
 *   descriptions of the spice itself — not claims about Anuratna's sourcing,
 *   processing, quality grades or health benefits.
 * - Every specification Anuratna has not supplied is `null`. Pages render a
 *   "to be confirmed" placeholder (or hide the row — see
 *   `site.showPlaceholders`). Fill these in as soon as they are confirmed.
 *
 * CATEGORIES
 * Anuratna is a multi-category trading company. Every product belongs to one
 * of `productCategories`. To add a category, add an entry there; to add a
 * product, add it to `products` with its `category` slug. The products page,
 * homepage, footer, contact form and sitemap pick both up automatically. A
 * category with no products yet is shown with an enquiry prompt.
 */

/**
 * Products page heading and introduction: Anuratna's own "Product Portfolio
 * & Future Expansion" copy (brand brief), used as supplied.
 */
export const productsPage = {
  eyebrow: "Product Portfolio",
  title: "Our Products",
  intro:
    "Anuratna offers a growing portfolio of carefully sourced products to meet the evolving requirements of domestic and international markets.",
  body: [
    "Our journey begins with Indian spices and agricultural products. As we expand our sourcing network and global partnerships, we aim to introduce additional product categories and customized solutions based on customer demand.",
  ],
  // Rendered with a link to the business enquiry form.
  customSourcing: "Customers can also contact us with specific sourcing requirements beyond our currently listed product portfolio.",
  customSourcingCta: "Share a sourcing requirement",
};

/**
 * Product categories, in display order.
 * `tagline` is optional. `range` describes what the category covers, or is
 * `null` while Anuratna has not confirmed it.
 */
export const productCategories = [
  {
    slug: "spices",
    name: "Spices",
    tagline: "Pure. Natural. Authentic.",
    summary:
      "Indian spices, starting with single-ingredient ginger, garlic and red chilli powders. Available in retail packs, with bulk and export supply on enquiry.",
    range: "Ginger, garlic and red chilli powders",
  },
  {
    slug: "agricultural-products",
    name: "Agricultural Products",
    tagline: null,
    summary:
      "Agricultural produce sourced from India through our grassroots network, to your specification. Tell us what you need and we’ll tell you what we can supply.",
    // To be supplied by Anuratna: the products in this category.
    range: null, // Not shown until set: add the range here once confirmed.
  },
];

/** Printed on every supplied pack (confirmed OK to show). */
export const packFacts = {
  origin: "Product of India",
  country: "India",
  netWeight: "200 g",
};

/** Specification rows shared by all products. `null` = not yet supplied. */
function baseSpecifications(ingredient) {
  return [
    { label: "Ingredient", value: ingredient },
    { label: "Country of origin", value: packFacts.country },
    { label: "Retail pack", value: `${packFacts.netWeight} (net weight, as printed on pack)` },
    { label: "Other pack sizes", value: null },
    { label: "Bulk / wholesale packaging", value: null },
    { label: "Shelf life", value: null },
    { label: "Storage instructions", value: null },
    { label: "Particle size (mesh)", value: null },
    { label: "Moisture content", value: null },
  ];
}

export const products = [
  {
    slug: "ginger-powder",
    category: "spices",
    name: "Ginger Powder",
    hindiName: "Sonth",
    ingredient: "Ginger",
    flavour: "Warm, zesty and gently pungent",
    summary:
      "Dried ginger, ground to a powder — a warming note for masala chai, curries, marinades, chutneys and baking.",
    metaDescription:
      "Anuratna Ginger Powder (Sonth) — dried ginger, ground for chai, curries, chutneys, marinades and baking. Product of India. Enquire for bulk, export or retail supply.",
    description: [
      "Ginger powder — known in Hindi as sonth — is dried ginger root ground into a powder. Its flavour is warm and zesty with a gentle, lingering pungency, a little more mellow and earthy than fresh ginger.",
      "In Indian kitchens it is a familiar part of masala chai, spice blends, sweet-sour chutneys and festive sweets, and it is just as at home in baking, marinades and soups.",
    ],
    kitchenUses: [
      "Masala chai and other spiced drinks",
      "Curries, dals and gravies",
      "Sonth chutney and other sweet-sour chutneys",
      "Marinades and dry rubs",
      "Cakes, biscuits and gingerbread",
      "Soups and stir-fries",
    ],
    businessUses: [
      "Spice blends and masalas",
      "Tea and beverage premixes",
      "Bakery and confectionery",
      "Sauces, chutneys and marinades",
      "Ready-to-cook and ready-to-eat foods",
    ],
    tip: "As a rough kitchen guide, about ¼ teaspoon of ginger powder can stand in for 1 tablespoon of freshly grated ginger. Start small and adjust to taste.",
    specifications: baseSpecifications("Ginger"),
    tint: "bg-[#f0dcb6]",
    image: {
      src: "/images/products/ginger-powder-pouch.png",
      width: 627,
      height: 929,
      alt: "Anuratna Ginger Powder (Sonth) in a green and gold stand-up pouch",
    },
    // 1200×630 social-sharing image (pouch on the product's tint colour)
    ogImage: "/images/og/ginger-powder.jpg",
  },
  {
    slug: "garlic-powder",
    category: "spices",
    name: "Garlic Powder",
    hindiName: "Lahsun",
    ingredient: "Garlic",
    flavour: "Savoury, mellow and aromatic",
    summary:
      "The savoury depth of garlic in an easy-to-measure powder — for tadkas, rubs, dips, soups and seasoning blends.",
    metaDescription:
      "Anuratna Garlic Powder (Lahsun) — savoury garlic flavour for tadkas, rubs, dips, soups and seasonings. Product of India. Enquire for bulk, export or retail supply.",
    description: [
      "Garlic powder — lahsun powder in Hindi — is dried garlic ground into a powder. It brings a savoury, mellow garlic flavour without any peeling or chopping, and blends evenly into both wet and dry dishes.",
      "It is especially handy wherever fresh garlic is hard to spread evenly: dry rubs, seasoning mixes, batters, dressings and snack coatings.",
    ],
    kitchenUses: [
      "Tadkas, dals and curries",
      "Rubs and marinades for paneer, vegetables and meat",
      "Garlic bread and pasta",
      "Dips, raitas and dressings",
      "Soups, stews and gravies",
      "Seasoning for popcorn, chips and fries",
    ],
    businessUses: [
      "Seasoning blends and snack coatings",
      "Sauces, dressings and dips",
      "Soups, gravies and instant mixes",
      "Ready meals",
      "Bakery items such as garlic bread",
    ],
    tip: "As a rough kitchen guide, about ⅛ teaspoon of garlic powder equals one fresh clove. When adding it to hot oil, keep the heat gentle — it can scorch quickly.",
    specifications: baseSpecifications("Garlic"),
    tint: "bg-[#ece2cf]",
    image: {
      src: "/images/products/garlic-powder-pouch.png",
      width: 627,
      height: 929,
      alt: "Anuratna Garlic Powder (Lahsun) in a green and gold stand-up pouch",
    },
    // 1200×630 social-sharing image (pouch on the product's tint colour)
    ogImage: "/images/og/garlic-powder.jpg",
  },
  {
    slug: "red-chilli-powder",
    category: "spices",
    name: "Red Chilli Powder",
    hindiName: "Lal Mirch",
    ingredient: "Red Chilli",
    flavour: "Bold colour, lively heat",
    summary:
      "Ground dried red chillies for colour and heat — the backbone of curries, gravies, pickles, marinades and street-food favourites.",
    metaDescription:
      "Anuratna Red Chilli Powder (Lal Mirch) — colour and heat for curries, pickles, marinades and snacks. Product of India. Enquire for bulk, export or retail supply.",
    description: [
      "Red chilli powder — lal mirch — is made by grinding dried red chillies. Across India it is relied on for two things at once: heat, and the warm red colour that makes curries and gravies so inviting.",
      "The balance of heat and colour depends on the variety of chilli used, which is why cooks often choose their chilli powder as carefully as any other ingredient.",
    ],
    kitchenUses: [
      "Curries, gravies and dals",
      "Tandoori and other marinades",
      "Pickles and chutneys",
      "Chaat, street food and snacks",
      "Tadkas and tempering",
      "Eggs, vegetables and stir-fries",
    ],
    businessUses: [
      "Masalas and spice blends",
      "Pickles, sauces and chutneys",
      "Snack and namkeen seasonings",
      "Marinades and ready-to-cook mixes",
      "Ready-to-eat meals",
    ],
    tip: "Bloom chilli powder for a few seconds in warm oil to deepen its flavour and colour — keep the heat moderate so it doesn’t burn and turn bitter.",
    specifications: [
      ...baseSpecifications("Red Chilli"),
      { label: "Chilli variety", value: null },
      { label: "Heat level (SHU)", value: null },
      { label: "Colour value (ASTA)", value: null },
    ],
    tint: "bg-[#ecc9b6]",
    image: {
      src: "/images/products/red-chilli-powder-pouch.png",
      width: 627,
      height: 929,
      alt: "Anuratna Red Chilli Powder (Lal Mirch) in a green and gold stand-up pouch",
    },
    // 1200×630 social-sharing image (pouch on the product's tint colour)
    ogImage: "/images/og/red-chilli-powder.jpg",
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getCategory(slug) {
  return productCategories.find((c) => c.slug === slug) ?? null;
}

export function productsInCategory(slug) {
  return products.filter((p) => p.category === slug);
}

/** Each category's section on the products page. */
export function categoryHref(slug) {
  return `/products#${slug}`;
}

export function productHref(slug) {
  return `/products/${slug}`;
}

/** Business enquiry link with this category pre-selected (for categories without listed products). */
export function categoryEnquiryHref(slug) {
  return `/contact?type=b2b&category=${slug}`;
}

/** Contact page link pre-filled for this product. `type`: "b2b" | "b2c" */
export function productEnquiryHref(slug, type = "b2c") {
  return `/contact?type=${type}&product=${slug}`;
}
