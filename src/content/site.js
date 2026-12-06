/**
 * Central brand and navigation content.
 *
 * Anything set to `null` is business information that has not been supplied
 * yet. Components render a clear "to be confirmed" placeholder instead of
 * inventing a value. Fill these in as soon as Anuratna confirms them.
 */
export const site = {
  name: "Anuratna",
  descriptor: "Premium Indian Spices",
  logoTagline: "Global Exports and Imports",
  tagline: "Pure. Natural. Authentic.",
  headline: "A Story in Every Spice.",
  description:
    "Anuratna brings you ginger, garlic and red chilli powders — premium Indian spices for home kitchens, retailers and food businesses.",
  locale: "en_IN",

  /**
   * true  — show "to be confirmed" markers for missing business information
   *         (useful while content is being gathered).
   * false — hide those rows/markers entirely (use for launch if any
   *         information is still outstanding).
   */
  showPlaceholders: true,
  language: "en-IN",

  // --- To be confirmed by Anuratna --------------------------------------
  legalName: null,
  foundingYear: null,
  contact: {
    email: "sales@anuratna.com",
    phone: null,
    whatsapp: null,
    address: null,
  },
  social: {
    instagram: null,
    facebook: null,
    linkedin: null,
    youtube: null,
  },
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Quality & Certifications", href: "/quality" },
  { label: "Contact Us", href: "/contact" },
  { label: "Recipes & Spice Journal", href: "/journal" },
];

export const enquiryCta = { label: "Enquire Now", href: "/contact" };

/**
 * Header and mobile-menu links. The contact page is left out because the
 * "Enquire Now" button beside them already leads there; the footer keeps the
 * full `mainNav`, including Contact Us.
 */
export const headerNav = mainNav.filter((item) => item.href !== enquiryCta.href);

export const enquiryPaths = {
  b2b: {
    label: "Wholesale & Distribution",
    href: "/contact?type=b2b",
  },
  b2c: {
    label: "Home Kitchens & Retail",
    href: "/contact?type=b2c",
  },
};
