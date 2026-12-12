/**
 * Central brand and navigation content.
 *
 * Anything set to `null` is business information that has not been supplied
 * yet. Components render a clear "to be confirmed" placeholder instead of
 * inventing a value. Fill these in as soon as Anuratna confirms them.
 */
export const site = {
  name: "Anuratna",
  // Full trading name, as used in the brand positioning brief and on the logo.
  // Not the registered legal name: set `legalName` below once confirmed.
  fullName: "Anuratna Global Exports and Imports",
  descriptor: "Global Sourcing, Export & Import",
  logoTagline: "Global Exports and Imports",
  // Company motto from the business card: used in the hero, the mobile menu
  // and the footer.
  motto: "Rooted in India. Trusted Worldwide.",
  tagline: "Rooted in India. Trusted Worldwide.",
  // Current product categories. Keep in step with `productCategories` in
  // products.js as new categories are added.
  category: "Spices & Agricultural Products",
  description:
    "Anuratna Global Exports and Imports is an India-based trading, sourcing, export and import company, beginning with spices and agricultural products for buyers worldwide.",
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
  foundingYear: "2026",
  contact: {
    email: "sales@anuratna.com",
    // The phone number is deliberately not shown on the site: visitors reach
    // Anuratna on WhatsApp instead (shown as "Chat on WhatsApp", without the
    // number). Set `phone` only if a number should be displayed publicly.
    phone: null,
    whatsapp: "+91 82374 41955",
    address: "Pune, Maharashtra, India",
  },
  /**
   * Social profiles, shown in this order in the footer and on the Contact page.
   * `href: null` = profile not live yet: shown as a "coming soon" placeholder
   * while `showPlaceholders` is true, hidden otherwise.
   * `network` picks the icon: instagram | linkedin | facebook.
   */
  social: [
    {
      network: "instagram",
      label: "Instagram",
      handle: "@anuratna_exim",
      href: "https://www.instagram.com/anuratna_exim/",
    },
    {
      network: "linkedin",
      label: "LinkedIn",
      handle: "Anuratna Global Exports and Imports",
      href: "https://www.linkedin.com/company/anuratna/",
    },
    {
      network: "facebook",
      label: "Facebook",
      handle: "Anuratna EXIM",
      href: "https://www.facebook.com/anuratna.exim",
    },
  ],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Products", href: "/products" },
  { label: "Quality & Certifications", href: "/quality" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Journal", href: "/journal" },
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
    label: "Sourcing, Export & Import",
    href: "/contact?type=b2b",
  },
  b2c: {
    label: "Product & General Questions",
    href: "/contact?type=b2c",
  },
};

/** Opening message pre-filled when a visitor starts a WhatsApp chat. */
export const whatsappGreeting = "Hello Anuratna, I’d like to make an enquiry.";

/**
 * WhatsApp chat link for `site.contact.whatsapp`, or null if none is set.
 * The number is part of the link (WhatsApp needs it) but is never displayed.
 */
export function whatsappHref(text = whatsappGreeting) {
  const digits = site.contact.whatsapp?.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
