/**
 * Recipes & Spice Journal.
 *
 * General culinary guidance only — no health, nutrition or medicinal claims,
 * and no claims about Anuratna's sourcing or processing.
 *
 * `publishedAt` (YYYY-MM-DD) is left null until Anuratna publishes the
 * journal; set it at launch so dates appear on articles and in structured data.
 *
 * Body blocks: { type: "p" | "h2" | "h3", text } · { type: "ul" | "ol", items }
 *              { type: "tip", text }
 */
export const journalCategories = {
  recipe: "Recipe",
  guide: "Spice Guide",
  kitchen: "Kitchen Notes",
};

export const articles = [
  {
    slug: "tadka-dal-with-ginger-garlic-and-chilli",
    title: "Everyday Tadka Dal with Ginger, Garlic & Red Chilli",
    category: "recipe",
    excerpt:
      "A comforting weeknight dal that brings all three spices together in one sizzling tempering.",
    metaDescription:
      "An easy tadka dal recipe using ginger powder, garlic powder and red chilli powder — a comforting weeknight dal finished with a sizzling spiced tempering.",
    spices: ["ginger-powder", "garlic-powder", "red-chilli-powder"],
    publishedAt: null,
    intro: [
      "Few dishes are as comforting — or as forgiving — as a simple tadka dal. Soft, simmered lentils are finished with a tadka (tempering): spices sizzled in hot ghee or oil and poured over the dal just before serving.",
      "Using ginger, garlic and red chilli powders keeps the prep quick: no peeling, grating or chopping beyond an onion and a tomato.",
    ],
    recipe: {
      serves: "4",
      prepTime: { label: "10 minutes", iso: "PT10M" },
      cookTime: { label: "35 minutes", iso: "PT35M" },
      ingredients: [
        {
          group: "For the dal",
          items: [
            "1 cup toor dal (split pigeon peas), rinsed until the water runs clear",
            "3 cups water",
            "½ teaspoon ground turmeric",
            "Salt, to taste",
          ],
        },
        {
          group: "For the tadka",
          items: [
            "2 tablespoons ghee or neutral oil",
            "1 teaspoon cumin seeds",
            "A pinch of asafoetida (hing), optional",
            "1 medium onion, finely chopped",
            "1 medium tomato, finely chopped",
            "½ teaspoon Anuratna Ginger Powder",
            "½ teaspoon Anuratna Garlic Powder",
            "½–1 teaspoon Anuratna Red Chilli Powder, to taste",
            "Fresh coriander and a squeeze of lemon, to serve",
          ],
        },
      ],
      method: [
        "Cook the dal: combine the rinsed dal, water and turmeric in a pressure cooker and cook for 3–4 whistles, or simmer in a covered pan for 30–40 minutes until completely soft. Whisk lightly, season with salt and add hot water if it is too thick.",
        "Start the tadka: heat the ghee in a small pan over medium heat. Add the cumin seeds and let them crackle, then add the asafoetida.",
        "Add the onion and cook for 5–6 minutes until golden. Add the tomato and cook until it softens and breaks down.",
        "Lower the heat. Stir in the ginger and garlic powders for about 10 seconds, then the red chilli powder for a few seconds more — the powders should smell fragrant, not scorched.",
        "Pour the sizzling tadka over the hot dal and stir. Finish with coriander and a squeeze of lemon, and serve with rice or rotis.",
      ],
    },
    body: [
      { type: "h2", text: "Tips for the best tadka" },
      {
        type: "ul",
        items: [
          "Spice powders cook in seconds. Add them over low heat, at the very end of the tadka, so they bloom without burning.",
          "If your tadka gets too hot, take the pan off the heat before adding the powders — the residual heat is enough.",
          "For a deeper red colour with less heat, use a little less chilli powder and let it sizzle in the ghee a moment longer.",
          "Dal thickens as it stands. Loosen leftovers with a splash of hot water when reheating.",
        ],
      },
    ],
  },
  {
    slug: "cooking-with-ginger-powder",
    title: "Cooking with Ginger Powder: A Practical Guide",
    category: "guide",
    excerpt:
      "When to add it, how much to use in place of fresh ginger, and the dishes where it truly shines.",
    metaDescription:
      "A practical guide to cooking with ginger powder (sonth): how it differs from fresh ginger, how much to use, when to add it and dishes where it shines.",
    spices: ["ginger-powder"],
    publishedAt: null,
    intro: [
      "Ginger powder — sonth — is made from dried ginger root. It shares fresh ginger’s warmth but has a character of its own: mellower, a little earthier, and easy to blend evenly into both wet and dry dishes.",
    ],
    body: [
      { type: "h2", text: "Fresh ginger or ginger powder?" },
      {
        type: "p",
        text: "Fresh ginger is bright, juicy and sharp; dried ginger powder is warmer and rounder. Neither is a perfect substitute for the other, but each has dishes where it works best. Powder is ideal when you want ginger flavour spread evenly through a dish, a drink or a dry mix — without fibres or extra moisture.",
      },
      { type: "h2", text: "How much to use" },
      {
        type: "p",
        text: "As a rough guide, about ¼ teaspoon of ginger powder can stand in for 1 tablespoon of freshly grated ginger. Ginger powder is concentrated, so start with less, taste, and add more if needed.",
      },
      { type: "h2", text: "When to add it" },
      {
        type: "ul",
        items: [
          "In curries and dals: add it with the other ground spices, briefly frying in oil over gentle heat to release its aroma.",
          "In chai: add a pinch while the water, tea and milk come to the boil, so the flavour infuses fully.",
          "In marinades and rubs: mix it straight in with the other spices — powder disperses more evenly than grated ginger.",
          "In baking: whisk it into the flour with the other dry ingredients.",
        ],
      },
      { type: "h2", text: "Where ginger powder shines" },
      {
        type: "ul",
        items: [
          "Masala chai and other spiced drinks",
          "Sonth chutney and other sweet-sour chutneys",
          "Spice blends and dry rubs",
          "Cakes, biscuits and gingerbread",
          "Soups, stews and lentil dishes",
        ],
      },
      {
        type: "tip",
        text: "Keep ginger powder in an airtight container, away from heat, light and moisture, and use a dry spoon. A good test of freshness is its aroma — it should smell warm and distinctly of ginger.",
      },
    ],
  },
  {
    slug: "garlic-powder-vs-fresh-garlic",
    title: "Garlic Powder or Fresh Garlic? When to Use Each",
    category: "kitchen",
    excerpt:
      "Both have a place in your kitchen. Here’s how their flavours differ and how to swap one for the other.",
    metaDescription:
      "Garlic powder vs fresh garlic: how their flavours differ, when each works best, how to substitute one for the other and tips for cooking with garlic powder.",
    spices: ["garlic-powder"],
    publishedAt: null,
    intro: [
      "Fresh garlic and garlic powder both deliver that unmistakable savoury flavour — but they behave very differently in the pan. Knowing when to reach for each will make your cooking easier and more consistent.",
    ],
    body: [
      { type: "h2", text: "How the flavours differ" },
      {
        type: "p",
        text: "Fresh garlic is pungent and sharp when raw, turning sweet and nutty as it cooks. Garlic powder is mellower and more rounded, with a toasty, savoury depth. It won’t give you the sizzle of fresh garlic hitting hot oil, but it blends seamlessly into sauces, batters and seasoning mixes.",
      },
      { type: "h2", text: "When garlic powder works best" },
      {
        type: "ul",
        items: [
          "Dry rubs, marinades and seasoning blends, where it coats evenly",
          "Batters and coatings for pakoras and fried snacks",
          "Dips, raitas and dressings, where raw garlic can be too harsh",
          "Seasoning popcorn, chips, fries and roasted nuts",
          "Soups and gravies that need a quick savoury boost",
        ],
      },
      { type: "h2", text: "When fresh garlic is the better choice" },
      {
        type: "p",
        text: "Choose fresh garlic when the garlic itself is the star — a garlicky stir-fry, a tadka where you want golden slivers, or dishes where its raw bite matters. Many cooks use both: fresh garlic for aroma at the start, a little powder in the spice mix for even depth.",
      },
      { type: "h2", text: "Swapping one for the other" },
      {
        type: "p",
        text: "As a rough guide, about ⅛ teaspoon of garlic powder equals one medium clove of fresh garlic. Adjust to taste — and remember that powder is more concentrated, so a little goes a long way.",
      },
      {
        type: "tip",
        text: "Garlic powder can scorch quickly in hot oil. Add it over gentle heat, or mix it with a splash of water first to make a quick paste before it goes into the pan.",
      },
    ],
  },
  {
    slug: "red-chilli-powder-colour-and-heat",
    title: "Red Chilli Powder: Getting Colour and Heat Just Right",
    category: "guide",
    excerpt:
      "Simple techniques for blooming chilli powder in oil, balancing heat and keeping its colour vibrant.",
    metaDescription:
      "How to cook with red chilli powder (lal mirch): blooming it in oil, balancing heat, keeping colour vibrant and fixing a dish that has become too spicy.",
    spices: ["red-chilli-powder"],
    publishedAt: null,
    intro: [
      "Red chilli powder does two jobs in Indian cooking: it brings heat, and it brings colour. A few simple techniques help you control both — so your curries look as good as they taste.",
    ],
    body: [
      { type: "h2", text: "Heat and colour are not the same thing" },
      {
        type: "p",
        text: "Different chilli varieties balance heat and colour differently. Some are prized mainly for their deep red colour and gentle warmth; others are much hotter. That is why many cooks add chilli powder in stages, tasting as they go, rather than all at once.",
      },
      { type: "h2", text: "Bloom it in oil — briefly" },
      {
        type: "p",
        text: "Chilli’s colour and flavour come alive in fat. Stir the powder into warm oil or ghee for just a few seconds before adding tomatoes, liquid or other ingredients. Keep the heat moderate: chilli powder burns quickly, turning dark and bitter.",
      },
      {
        type: "ul",
        items: [
          "Lower the heat before adding chilli powder to a hot pan.",
          "Have your next ingredient — tomatoes, yoghurt or water — ready to go in straight after.",
          "For a vibrant red tadka, pour hot (not smoking) ghee over chilli powder off the heat.",
        ],
      },
      { type: "h2", text: "If a dish is too spicy" },
      {
        type: "ul",
        items: [
          "Stir in yoghurt, cream or coconut milk to soften the heat.",
          "Add a little sugar, jaggery or a squeeze of lemon to balance it.",
          "Bulk out the dish with more of the base ingredients — extra dal, vegetables or gravy.",
          "Serve with plain rice, rotis or a cooling raita.",
        ],
      },
      { type: "h2", text: "Everyday uses" },
      {
        type: "p",
        text: "Beyond curries and dals, red chilli powder brings life to marinades, pickles, chaat, eggs, roasted vegetables and snack seasonings. A pinch with salt over fresh fruit such as guava or mango is a favourite in many Indian homes.",
      },
      {
        type: "tip",
        text: "Store chilli powder airtight, away from light and heat, to help it keep its colour. Use a dry spoon, and wash your hands after handling it — and avoid touching your eyes.",
      },
    ],
  },
];

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug) ?? null;
}

export function articleHref(slug) {
  return `/journal/${slug}`;
}

/** Rough reading time in minutes (≈200 words per minute). */
export function readingTime(article) {
  const text = [
    ...(article.intro ?? []),
    ...article.body.flatMap((b) => b.items ?? [b.text]),
    ...(article.recipe ? [...article.recipe.ingredients.flatMap((g) => g.items), ...article.recipe.method] : []),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
