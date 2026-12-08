/**
 * About Us copy.
 *
 * NOT INVENTED: founders, founding year, location, sourcing regions, farmer
 * partnerships and company history are left as `null` and render as
 * placeholders until Anuratna supplies them.
 *
 * REVIEW: `story`, `philosophy`, `mission` and `vision` are brand-voice
 * drafts written from the approved tagline ("Pure. Natural. Authentic.") and
 * what is printed on the packaging. Anuratna should approve or replace them.
 */
export const about = {
  header: {
    eyebrow: "About Us",
    title: "A story in every spice",
    intro:
      "Anuratna is a spice brand built around three essentials of the Indian kitchen — ginger, garlic and red chilli — offered as simple, single-ingredient powders.",
  },

  story: {
    eyebrow: "Our Story",
    title: "Where flavour meets heritage",
    image: {
      src: "/images/about/our-story-kitchen.webp",
      alt: "A rustic Indian kitchen: ginger, garlic and dried red chillies on a wooden table beside a stone mortar and brass spice tins",
    },
    body: [
      "In Indian kitchens, spices are never just ingredients. They carry memories of family meals, regional recipes and techniques passed from one generation of cooks to the next.",
      "Anuratna began with a simple idea: to honour that heritage by offering a small range of everyday spices, done with care and labelled honestly — so home cooks and food businesses alike know exactly what they are using.",
    ],
    founders: "Swapnil Bambale, Founder & CEO",
    location: "Pune, Maharashtra, India",
    // To be supplied by Anuratna:
    foundingYear: null,
    sourcing: null,
  },

  philosophy: {
    eyebrow: "Our Philosophy",
    title: "Pure. Natural. Authentic.",
    pillars: [
      {
        title: "Pure",
        body: "One spice per pack. Each powder lists a single ingredient — ginger, garlic or red chilli — and nothing else.",
      },
      {
        title: "Natural",
        body: "The flavour should come from the spice itself: dried, ground and packed, so its own character does the work in your cooking.",
      },
      {
        title: "Authentic",
        body: "Rooted in Indian cooking traditions and a product of India — spices chosen for the dishes they have always belonged to.",
      },
    ],
  },

  mission: {
    title: "Our Mission",
    body: "To bring honest, single-ingredient Indian spices to home kitchens and food businesses, with clear labelling and genuine care at every step.",
  },
  vision: {
    title: "Our Vision",
    body: "To be a trusted name in Indian spices — known for flavour, for transparency, and for keeping the story of every spice alive.",
  },
};
