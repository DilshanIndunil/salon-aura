export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  recommendedService: string;
  recommendedHref: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaways: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "hair-botox-vs-keratin-sri-lankan-humidity",
    title: "Hair Botox vs Keratin: Which Smoothing Ritual Fits Sri Lankan Humidity?",
    category: "HAIR CARE",
    date: "NOVEMBER 2026",
    readTime: "4 MIN READ",
    image: "/images/blog-keratin-botox.jpg",
    excerpt:
      "Both leave hair silky and calm, yet they serve very different hair goals. Here is how our senior stylists help you decide.",
    recommendedService: "Hair",
    recommendedHref: "/hair",
    sections: [
      {
        heading: "Understanding the core difference",
        paragraphs: [
          "Despite the similar mirror-gloss finish you see walking out of the salon, Hair Botox and Brazilian Keratin work at completely different levels of the hair fibre. Hair Botox is an intensive deep-conditioning infusion packed with amino acids, botanical oils, and restorative proteins that fill micro-gaps along damaged cuticles without chemically altering your natural wave pattern.",
          "Keratin, by contrast, is a smoothing treatment that coats and semi-permanently relaxes stubborn frizz and curl structure — making daily styling dramatically faster in Colombo's year-round coastal humidity.",
        ],
      },
      {
        heading: "Choose Hair Botox when you want bounce and repair",
        paragraphs: [
          "If your hair feels dry from heat styling, highlights, or hard water — yet you still love natural movement and volume — Hair Botox is the cleaner, lighter answer. Expect noticeably softer texture, effortless detangling, and luminous shine for 8 to 12 weeks.",
          "Because Aura publishes clear length-based pricing starting from LKR 9,300 for short hair, many guests book Hair Botox right before holidays, weddings, or seasonal colour refreshes.",
        ],
      },
      {
        heading: "Choose Keratin when humidity wins every morning",
        paragraphs: [
          "If you spend 40 minutes blow-drying and flat-ironing only for your hair to swell the moment you step outdoors, Brazilian Keratin or Nanoplastia gives you months of sleek, low-effort calm. Pair it with a sulphate-free shampoo and your morning routine drops to minutes.",
        ],
      },
    ],
    takeaways: [
      "Hair Botox prioritises repair, gloss, and natural movement (from LKR 9,300).",
      "Keratin prioritises maximum frizz control and sleekness in high humidity (from LKR 16,500).",
      "Both pair best with sulphate-free home care and warm-water rinses.",
    ],
  },
  {
    slug: "bridal-glow-timeline-2026",
    title: "The Calm Bride's Countdown: From Six Months Out to the Morning Of",
    category: "BRIDAL",
    date: "OCTOBER 2026",
    readTime: "5 MIN READ",
    image: "/images/service-bridal.jpg",
    excerpt:
      "Timeless bridal radiance is rarely created in a single morning. Here is the calm, structured preparation timeline our brides love.",
    recommendedService: "Bridal",
    recommendedHref: "/bridal",
    sections: [
      {
        heading: "Three to six months before: establish your canvas",
        paragraphs: [
          "The secret behind photographs where bridal makeup looks weightless and lit-from-within is months of consistent, gentle skin barrier care. Begin with a diagnostic skin consultation and space hydrating or brightening facials every four weeks rather than trying aggressive treatments at the last minute.",
          "This is also the ideal window to test dimensional hair colour or bond-repair spa sessions so your hair has healthy body for Kandyan chignons, soft modern waves, or fresh jasmine styling.",
        ],
      },
      {
        heading: "Four weeks before: your bridal trial & saree precision",
        paragraphs: [
          "Bring your saree, veil or jewellery photographs to your trial consultation. Seeing how your chosen gold, ivory, or pastel silk interacts with undertone lighting ensures zero surprises on wedding morning.",
        ],
      },
      {
        heading: "The final week: polish without stress",
        paragraphs: [
          "Schedule your gentle peel-off waxing, spa manicure, pedicure, and botanical body polish 3 to 4 days prior. On the wedding morning itself, everything runs to a calm, unhurried schedule — leaving space for family moments and deep breaths.",
        ],
      },
    ],
    takeaways: [
      "Start monthly glow facials 3–4 months ahead; never test brand-new actives in the final week.",
      "Pre-pleating and box-folding your saree saves precious morning calm.",
      "Explore Aura's Classic, Gold, and Platinum bridal journeys for transparent planning.",
    ],
  },
  {
    slug: "korean-glass-skin-tropical-climate",
    title: "Korean Glass Skin Rituals Adapted for Sri Lanka's Tropical Climate",
    category: "SKIN",
    date: "OCTOBER 2026",
    readTime: "4 MIN READ",
    image: "/images/blog-glass-skin.jpg",
    excerpt:
      "Dewy, translucent luminosity without heavy grease — how multi-weight hydration transforms skin in warm, humid weather.",
    recommendedService: "Skin",
    recommendedHref: "/skin",
    sections: [
      {
        heading: "Why heavy creams fail in warm humidity",
        paragraphs: [
          "Many people confuse glass skin with thick, occlusive layers. In Sri Lanka's warm climate, heavy balms often sit on the surface and congest pores. True glass skin comes from deep water-based hydration paired with silky exfoliation so light reflects cleanly off calm, bouncy skin.",
        ],
      },
      {
        heading: "Inside the Aura Hydro-Infusion Facial",
        paragraphs: [
          "Our Korean Glass Skin Hydro-Infusion ritual begins with gentle enzymatic pore clearing, followed by layered low-molecular hyaluronic serums, cooling cryotherapy massage, and an illuminating essence mask that leaves skin visibly plumper the very same evening.",
        ],
      },
    ],
    takeaways: [
      "Prioritise lightweight gel-serums and double cleansing over thick night creams.",
      "Monthly hydro-infusion facials prevent humidity congestion while amplifying natural glow.",
      "Always seal morning hydration with a broad-spectrum matte SPF.",
    ],
  },
  {
    slug: "2026-hair-colour-and-cut-edit",
    title: "The 2026 Hair Edit: Dimensional Espresso, Soft Layers & Effortless Shine",
    category: "HAIR TRENDS",
    date: "SEPTEMBER 2026",
    readTime: "3 MIN READ",
    image: "/images/offer-hair-colour.jpg",
    excerpt:
      "This year's most requested looks move away from high-maintenance bleach towards luminous, expensive-looking warmth.",
    recommendedService: "Hair",
    recommendedHref: "/hair",
    sections: [
      {
        heading: "Lived-in colour that grows out gracefully",
        paragraphs: [
          "Across our Kurunegala studios, guests are asking for colour that looks just as refined at week ten as it does on day one. Hand-painted espresso-caramel balayage, roasted hazelnut ribbons, and subtle face-framing highlights brighten the complexion without harsh root lines.",
        ],
      },
      {
        heading: "Movement-first tailoring",
        paragraphs: [
          "Long feathered layers, collarbone butterfly cuts, and clean blunt bobs with internal weight removal allow hair to fall into shape even when air-dried — essential for busy Colombo weekdays.",
        ],
      },
    ],
    takeaways: [
      "Warm caramel, mocha, and cinnamon tones flatter South Asian undertones effortlessly.",
      "Pair fresh colour with a bond-repair ritual to lock pigment and mirror gloss.",
    ],
  },
  {
    slug: "modern-sri-lankan-gentlemans-grooming-routine",
    title: "The Modern Gentleman's Grooming Routine: Sharp, Simple, Consistent",
    category: "MEN'S GROOMING",
    date: "SEPTEMBER 2026",
    readTime: "4 MIN READ",
    image: "/images/blog-mens-routine.jpg",
    excerpt:
      "Great grooming never looks overdone. Four dependable monthly habits that elevate haircuts, beard geometry, and skin clarity.",
    recommendedService: "Men's grooming",
    recommendedHref: "/mens-grooming",
    sections: [
      {
        heading: "A three-week fade rhythm",
        paragraphs: [
          "Waiting until a haircut loses its silhouette creates awkward grow-out weeks. A quick 30-minute taper refresh and neckline tidy every three weeks keeps structure sharp year-round.",
        ],
      },
      {
        heading: "Skin & beard care without complexity",
        paragraphs: [
          "Daily sun exposure and city commute dust dull skin fast. Pairing a monthly Charcoal Deep-Cleanse Facial with a conditioned, well-mapped beard line instantly freshens your appearance with zero fussy steps at home.",
        ],
      },
    ],
    takeaways: [
      "Book a Signature Cut + Beard Sculpt combo every 3–4 weeks for effortless polish.",
      "Express 10-minute grey blending delivers subtle natural tone without flat solid dye.",
    ],
  },
  {
    slug: "botanical-waxing-and-post-care-guide",
    title: "Botanical Waxing & Post-Care: How to Keep Skin Calm and Velvet-Smooth",
    category: "BODY & WAXING",
    date: "AUGUST 2026",
    readTime: "3 MIN READ",
    image: "/images/editorial-stilllife.jpg",
    excerpt:
      "Why gentle plant-oil waxes like Rica and strip-free peel-off formulas have replaced harsh traditional waxing — and what to do after.",
    recommendedService: "Waxing",
    recommendedHref: "/waxing",
    sections: [
      {
        heading: "Why formula matters for sensitive skin",
        paragraphs: [
          "Traditional waxes adhere to both skin and hair, triggering unnecessary redness. Botanical Rica and strip-free pearl waxes wrap gently around the hair shaft itself while nourishing the skin with natural plant oils — resulting in cleaner removal and far less irritation.",
        ],
      },
      {
        heading: "The 24-hour calm rule",
        paragraphs: [
          "For 24 hours after waxing, avoid saunas, heavy workouts, fragranced body lotions, and direct beach sun. Begin gentle exfoliation three days later to keep skin smooth and prevent ingrown hairs.",
        ],
      },
    ],
    takeaways: [
      "Opt for Rica or strip-free peel-off wax for face, underarms, and sensitive areas.",
      "Moisturise daily with aloe or light botanical oils between sessions.",
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
