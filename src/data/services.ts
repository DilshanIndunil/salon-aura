export type CategorySlug =
  | "hair"
  | "skin"
  | "nails"
  | "body"
  | "waxing"
  | "mens-grooming"
  | "bridal"
  | "kids";

export interface ServiceItem {
  id: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  subcategory: string;
  price: number;
  popular?: boolean;
  note?: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroLine1: string;
  heroLine2: string;
  summary: string;
  heroDescription: string;
  image: string;
  mobileImage?: string;
  featureImage: string;
  arch: "top" | "bottom";
  goals: string[];
  featuredOnHome?: boolean;
  homeSpan?: "wide" | "narrow" | "third" | "full";
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "hair",
    title: "Hair",
    shortTitle: "Hair",
    eyebrow: "AURA HAIR",
    heroLine1: "Hair that moves",
    heroLine2: "with you.",
    summary: "Precision cuts, smoothing rituals, dimensional colour & restorative spa care.",
    heroDescription:
      "From effortless signature blowouts and Hair Botox to dimensional colour and scalp therapy — tailored to Sri Lankan hair textures and climate.",
    image: "/images/service-hair.jpg",
    featureImage: "/images/hair-botox.jpg",
    arch: "top",
    goals: [
      "A SHARPER CUT",
      "SMOOTHER HAIR",
      "FRESH COLOUR",
      "FRIZZ CARE",
      "SCALP CARE",
      "EVENT STYLING",
    ],
    featuredOnHome: true,
    homeSpan: "wide",
  },
  {
    slug: "skin",
    title: "Skin",
    shortTitle: "Skin",
    eyebrow: "AURA SKIN",
    heroLine1: "Calm, luminous",
    heroLine2: "skin care.",
    summary: "Targeted glow facials, botanical hydration, brightening peels & brow artistry.",
    heroDescription:
      "Clinical-grade formulations paired with serene spa touch to restore clarity, hydration, and an unmistakable tropical glow.",
    image: "/images/service-skin.jpg",
    featureImage: "/images/blog-glass-skin.jpg",
    arch: "bottom",
    goals: [
      "INSTANT GLOW",
      "DEEP HYDRATION",
      "SKIN LIGHTENING",
      "THREADING",
      "EYE CARE",
      "EVENT PREP",
    ],
    featuredOnHome: true,
    homeSpan: "narrow",
  },
  {
    slug: "nails",
    title: "Nails",
    shortTitle: "Nails",
    eyebrow: "AURA NAILS",
    heroLine1: "Polished down",
    heroLine2: "to the detail.",
    summary: "Classic & spa manicures, gel artistry, builder extensions & restorative pedicures.",
    heroDescription:
      "Hygiene-first nail rituals crafted at our marble nail bars — whether you want whisper-quiet sheer neutrals or sculpted acrylic artistry.",
    image: "/images/service-nails.jpg",
    featureImage: "/images/editorial-stilllife.jpg",
    arch: "top",
    goals: [
      "CLASSIC MANICURE",
      "SPA PEDICURE",
      "GEL COLOUR",
      "EXTENSIONS",
      "ACRYLIC NAILS",
      "NAIL ART",
    ],
    featuredOnHome: true,
    homeSpan: "third",
  },
  {
    slug: "body",
    title: "Body",
    shortTitle: "Body",
    eyebrow: "AURA BODY",
    heroLine1: "Slow down.",
    heroLine2: "Reset completely.",
    summary: "Aromatic body polishing, deeply restorative spa rituals & tension relief.",
    heroDescription:
      "Step away from the city rush into hushed candlelit suites designed for complete physical renewal and velvet-smooth skin.",
    image: "/images/service-body.jpg",
    featureImage: "/images/editorial-stilllife.jpg",
    arch: "bottom",
    goals: [
      "RELAXATION",
      "BODY POLISH",
      "FOOT SPA",
      "EXFOLIATION",
      "BACK CARE",
      "HANDS & FEET",
    ],
    featuredOnHome: true,
    homeSpan: "third",
  },
  {
    slug: "mens-grooming",
    title: "Men's grooming",
    shortTitle: "Men's",
    eyebrow: "AURA FOR HIM",
    heroLine1: "Grooming.",
    heroLine2: "Without the guesswork.",
    summary: "Precision fades, beard sculpting, grey blending, detox facials & scalp rituals.",
    heroDescription:
      "Dedicated grooming craftsmanship for modern Sri Lankan gentlemen — crisp cuts, sharp lines, and effortless everyday maintenance.",
    image: "/images/service-mens.jpg",
    featureImage: "/images/blog-mens-routine.jpg",
    arch: "top",
    goals: [
      "HAIRCUT",
      "BEARD CARE",
      "GREY COVERAGE",
      "FACIAL",
      "WAXING",
      "HAIR TREATMENTS",
    ],
    featuredOnHome: true,
    homeSpan: "third",
  },
  {
    slug: "bridal",
    title: "Bridal",
    shortTitle: "Bridal",
    eyebrow: "AURA BRIDAL",
    heroLine1: "From first glow",
    heroLine2: "to final vow.",
    summary: "Bespoke Kandyan, Indian & modern bridal artistry, saree draping & pre-bridal plans.",
    heroDescription:
      "A calm, deeply personal bridal journey — beginning with skin and hair preparation weeks ahead and culminating in timeless wedding-day radiance.",
    image: "/images/service-bridal.jpg",
    mobileImage: "/images/service-bridal-mobile.jpg",
    featureImage: "/images/service-bridal-mobile.jpg",
    arch: "bottom",
    goals: [
      "KANDYAN BRIDAL",
      "MODERN BRIDAL",
      "PRE-BRIDAL GLOW",
      "GROOM DRESSING",
      "RETINUE & PARTY",
      "TRIAL SESSION",
    ],
    featuredOnHome: true,
    homeSpan: "full",
  },
  {
    slug: "waxing",
    title: "Waxing",
    shortTitle: "Waxing",
    eyebrow: "AURA WAXING",
    heroLine1: "Smooth skin,",
    heroLine2: "gentle precision.",
    summary: "Botanical Rica, honey & strip-free peel-off waxing for face and full body.",
    heroDescription:
      "Warm botanical waxes selected for sensitive tropical skin — performed swiftly and hygienically in private rooms.",
    image: "/images/service-waxing.jpg",
    featureImage: "/images/service-body.jpg",
    arch: "top",
    goals: [
      "FACE WAXING",
      "ARMS",
      "LEGS",
      "UNDERARMS",
      "FULL BODY",
      "MEN'S WAXING",
    ],
  },
  {
    slug: "kids",
    title: "Kids",
    shortTitle: "Kids",
    eyebrow: "AURA LITTLE ONES",
    heroLine1: "Gentle cuts",
    heroLine2: "for little smiles.",
    summary: "Patient, stress-free haircuts, event styling & convenient family appointments.",
    heroDescription:
      "Friendly stylists who make every first trim, school cut, and family celebration feel easy, calm, and joyful.",
    image: "/images/hero-services.jpg",
    featureImage: "/images/service-hair.jpg",
    arch: "bottom",
    goals: [
      "FIRST HAIRCUT",
      "SCHOOL TRIM",
      "EVENT STYLING",
      "BRAIDING",
      "FAMILY VISIT",
      "GENTLE WASH",
    ],
  },
];

type CompactEntry = [string, string, number, boolean?];

function buildCategoryItems(
  category: CategorySlug,
  categoryLabel: string,
  entries: CompactEntry[]
): ServiceItem[] {
  return entries.map(([subcategory, name, price, popular], idx) => ({
    id: `${category}-${idx + 1}`,
    category,
    categoryLabel,
    subcategory,
    name,
    price,
    popular,
  }));
}

const HAIR_ITEMS = buildCategoryItems("hair", "Hair", [
  ["Haircuts & Styling", "Ladies' Signature Haircut & Blow Dry", 3800, true],
  ["Haircuts & Styling", "Creative Restyle Cut & Finish", 4800],
  ["Haircuts & Styling", "Fringe / Bangs Trim", 1100],
  ["Haircuts & Styling", "Wash & Signature Blow Dry (Short)", 2400],
  ["Haircuts & Styling", "Wash & Signature Blow Dry (Medium)", 3000],
  ["Haircuts & Styling", "Wash & Signature Blow Dry (Long)", 3800],
  ["Haircuts & Styling", "Ironing / Soft Waves Styling (Short)", 2800],
  ["Haircuts & Styling", "Ironing / Soft Waves Styling (Medium)", 3500],
  ["Haircuts & Styling", "Ironing / Soft Waves Styling (Long)", 4400],
  ["Haircuts & Styling", "Editorial Updo / Event Hair Setting", 5500],
  ["Haircuts & Styling", "Saree Hair Setting with Fresh Flowers", 4800],
  ["Hair Botox & Smoothing", "Botox Hair Spa — Short", 9300, true],
  ["Hair Botox & Smoothing", "Botox Hair Spa — Medium", 14200],
  ["Hair Botox & Smoothing", "Botox Hair Spa — Long", 20500],
  ["Hair Botox & Smoothing", "Brazilian Keratin Treatment — Short", 16500],
  ["Hair Botox & Smoothing", "Brazilian Keratin Treatment — Medium", 23500],
  ["Hair Botox & Smoothing", "Brazilian Keratin Treatment — Long", 31500],
  ["Hair Botox & Smoothing", "Nanoplastia Organic Smoothing — Short", 19000],
  ["Hair Botox & Smoothing", "Nanoplastia Organic Smoothing — Medium", 26500],
  ["Hair Botox & Smoothing", "Nanoplastia Organic Smoothing — Long", 34500],
  ["Hair Botox & Smoothing", "Hair Rebonding — Short", 14500],
  ["Hair Botox & Smoothing", "Hair Rebonding — Medium", 21000],
  ["Hair Botox & Smoothing", "Hair Rebonding — Long", 28000],
  ["Hair Botox & Smoothing", "Hair Relaxing — Short", 11500],
  ["Hair Botox & Smoothing", "Hair Relaxing — Medium", 16500],
  ["Hair Botox & Smoothing", "Hair Relaxing — Long", 22000],
  ["Hair Colour", "Root Touch-Up (Ammonia-Free)", 5800],
  ["Hair Colour", "Root Touch-Up (Classic Permanent)", 4900],
  ["Hair Colour", "Global Hair Colour — Short", 8500],
  ["Hair Colour", "Global Hair Colour — Medium", 11800],
  ["Hair Colour", "Global Hair Colour — Long", 15500],
  ["Hair Colour", "Ammonia-Free Global Colour — Short", 10200],
  ["Hair Colour", "Ammonia-Free Global Colour — Medium", 13800],
  ["Hair Colour", "Ammonia-Free Global Colour — Long", 18200],
  ["Hair Colour", "Gloss Toner & Shine Refresh", 6500],
  ["Highlights & Balayage", "Face-Framing Money Piece Highlights", 8500],
  ["Highlights & Balayage", "Partial Foil Highlights — Medium", 14500],
  ["Highlights & Balayage", "Full Head Highlights — Short", 16000],
  ["Highlights & Balayage", "Full Head Highlights — Medium", 21500],
  ["Highlights & Balayage", "Full Head Highlights — Long", 27500],
  ["Highlights & Balayage", "Signature Hand-Painted Balayage — Medium", 24500],
  ["Highlights & Balayage", "Signature Hand-Painted Balayage — Long", 32000],
  ["Highlights & Balayage", "Ombre / Sombre Dimensional Melt", 26000],
  ["Highlights & Balayage", "Per Foil Accent Streak", 1400],
  ["Hair Spa & Rituals", "Nourishing Essential Hair Spa — Short", 4200],
  ["Hair Spa & Rituals", "Nourishing Essential Hair Spa — Medium", 5400],
  ["Hair Spa & Rituals", "Nourishing Essential Hair Spa — Long", 6800],
  ["Hair Spa & Rituals", "Olaplex Bond Repair Ritual — Short", 7500],
  ["Hair Spa & Rituals", "Olaplex Bond Repair Ritual — Medium", 9800],
  ["Hair Spa & Rituals", "Olaplex Bond Repair Ritual — Long", 12500],
  ["Hair Spa & Rituals", "Moroccanoil Intense Hydration Mask", 5800],
  ["Hair Spa & Rituals", "Protein Reconstruction Therapy", 6400],
  ["Scalp Care", "Anti-Dandruff Purifying Scalp Ritual", 5200],
  ["Scalp Care", "Hair Fall Control Follicle Therapy", 6200],
  ["Scalp Care", "Warm Ayurvedic Herbal Oil Head Massage", 3200],
  ["Scalp Care", "Detoxifying Charcoal Scalp Scrub & Steam", 4800],
  ["Texture & Perming", "Soft Beach Waves Perm — Medium", 16500],
  ["Texture & Perming", "Volumising Root Perm", 12500],
  ["Texture & Perming", "Digital Loose Curls Perm — Long", 21500],
  ["Haircuts & Styling", "Bridal Trial Hair Styling Session", 6800],
  ["Hair Colour", "Pre-Lightening / Bleaching — Medium", 11500],
  ["Hair Colour", "Pre-Lightening / Bleaching — Long", 15500],
  ["Hair Spa & Rituals", "Kerastase Fusio-Dose Instant Gloss Ritual", 8900],
]);

const SKIN_ITEMS = buildCategoryItems("skin", "Skin", [
  ["Signature Facials", "Aura Instant Radiance Glow Facial", 6500, true],
  ["Signature Facials", "Korean Glass Skin Hydro-Infusion Facial", 11500],
  ["Signature Facials", "24K Gold Luminous Bridal Facial", 12800],
  ["Signature Facials", "Deep Pore Clarifying Detox Facial", 7800],
  ["Signature Facials", "Hyaluronic Dew Hydration Ritual", 8900],
  ["Signature Facials", "Vitamin C Brightening Botanical Facial", 8400],
  ["Signature Facials", "Anti-Ageing Collagen Lift Facial", 13500],
  ["Signature Facials", "Sensitive Skin Calming Chamomile Facial", 7500],
  ["Signature Facials", "Express 30-Minute Lunchtime Glow Clean-Up", 4500],
  ["Advanced Skin Care", "Hydra-Dermabrasion Glow Therapy", 14500],
  ["Advanced Skin Care", "Oxygen Jet Brightening Infusion", 12200],
  ["Advanced Skin Care", "LED Photo-Rejuvenation Add-On", 3800],
  ["Advanced Skin Care", "Gentle Fruit Acid Glow Peel", 8500],
  ["Advanced Skin Care", "Acne Control High-Frequency Cleanse", 7900],
  ["Skin Lightening & De-Tan", "Face & Neck Botanical De-Tan Pack", 3600],
  ["Skin Lightening & De-Tan", "Full Arms Radiance De-Tan", 4200],
  ["Skin Lightening & De-Tan", "Back & Shoulders Even-Tone Polish", 4800],
  ["Skin Lightening & De-Tan", "Underarm Brightening Peel Ritual", 3400],
  ["Eye & Lip Care", "Under-Eye Dark Circle Recovery Ritual", 3200],
  ["Eye & Lip Care", "Collagen Eye Contour Lift Patch", 2400],
  ["Eye & Lip Care", "Rose Quartz Lip Exfoliation & Plump Mask", 1900],
  ["Threading & Brows", "Precision Eyebrow Threading", 750],
  ["Threading & Brows", "Upper Lip Threading", 450],
  ["Threading & Brows", "Chin & Forehead Threading", 650],
  ["Threading & Brows", "Full Face Threading", 2200],
  ["Threading & Brows", "Brow Lamination & Sculpt", 6800],
  ["Threading & Brows", "Brow Tint & Shape", 2800],
  ["Threading & Brows", "Lash Lift & Keratin Tint", 7900],
]);

const NAILS_ITEMS = buildCategoryItems("nails", "Nails", [
  ["Manicures", "Classic Cuticle Care & Polish Manicure", 2800, true],
  ["Manicures", "Aura Luxury Rose Spa Manicure", 4400],
  ["Manicures", "Paraffin Velvet Hydration Manicure", 5200],
  ["Manicures", "Express Shape & Polish (Hands)", 1600],
  ["Manicures", "French Finish Classic Manicure", 3400],
  ["Pedicures", "Classic Restorative Pedicure", 3600],
  ["Pedicures", "Aura Botanical Spa Pedicure", 5400],
  ["Pedicures", "Cracked Heel Intensive Repair Pedicure", 6200],
  ["Pedicures", "Warm Candle Oil Luxury Pedicure", 6800],
  ["Pedicures", "Express Shape & Polish (Feet)", 1900],
  ["Gel Polish", "Soak-Off Gel Colour (Hands)", 4200],
  ["Gel Polish", "Soak-Off Gel Colour (Feet)", 4500],
  ["Gel Polish", "Gel Manicure with Cuticle Spa", 5600],
  ["Gel Polish", "Gel Pedicure with Foot Spa", 6600],
  ["Gel Polish", "BIAB Builder Gel Natural Overlay", 6800],
  ["Gel Polish", "Chrome / Cat-Eye Gel Finish", 5400],
  ["Gel Polish", "Safe Gel Polish Removal & Buff", 1500],
  ["Nail Extensions", "Full Set Hard Gel Extensions", 10500],
  ["Nail Extensions", "Full Set Acrylic Sculpted Extensions", 9800],
  ["Nail Extensions", "Soft Gel-X Press Extensions", 8900],
  ["Nail Extensions", "Extension Infill & Rebalance (2–3 Weeks)", 6800],
  ["Nail Extensions", "Single Broken Nail Repair", 1200],
  ["Nail Extensions", "Full Extension Removal & Nail Strengthener", 2600],
  ["Nail Art", "Minimalist Line / Foil Art (Per Nail)", 450],
  ["Nail Art", "3D Floral / Pearl Bridal Nail Art (Full Set)", 4800],
  ["Nail Art", "French Ombre / Baby Boomer Upgrade", 2400],
  ["Eyelash Extensions", "Classic Natural Silk Lash Extensions", 11500],
  ["Eyelash Extensions", "Hybrid Wispy Lash Extensions", 13800],
  ["Eyelash Extensions", "Russian Volume Full Lash Extensions", 16500],
  ["Eyelash Extensions", "Lash Extension Infill (2–3 Weeks)", 7500],
  ["Eyelash Extensions", "Gentle Lash Extension Removal", 2500],
  ["Lashes & Brows", "Keratin Lash Lift & Tint", 7900],
  ["Lashes & Brows", "Brow Lamination & Sculpting", 6800],
  ["Lashes & Brows", "Henna Brow Tint & Precision Shape", 3600],
  ["Piercing & Warts Care", "Hygienic Ear Lobe Piercing (Stud Included)", 2900],
  ["Piercing & Warts Care", "Nose Piercing (Medical-Grade Stud)", 3200],
  ["Piercing & Warts Care", "Precision Skin Tag / Wart Removal (Per Spot)", 2400],
]);

const BODY_ITEMS = buildCategoryItems("body", "Body", [
  ["Body Polishing", "Full Body Botanical Sea-Salt & Almond Polish", 11500, true],
  ["Body Polishing", "Sandalwood & Saffron Bridal Body Glow", 13800],
  ["Spa Rituals", "Aromatherapy Full Body Relaxation Ritual (60 min)", 10500],
  ["Spa Rituals", "Warm Stone Back, Neck & Shoulder De-Stress (30 min)", 5200],
  ["Spa Rituals", "Revitalising Reflexology Foot Spa (30 min)", 4400],
  ["Spa Rituals", "Clarifying Back Spa & Mineral Mud Mask", 6900],
]);

const WAXING_ITEMS = buildCategoryItems("waxing", "Waxing", [
  ["Face Waxing", "Eyebrow Botanical Peel-Off Wax", 1200],
  ["Face Waxing", "Upper Lip Rica Wax", 750],
  ["Face Waxing", "Chin & Jawline Wax", 950],
  ["Face Waxing", "Sideburns Wax", 1100],
  ["Face Waxing", "Full Face Gentle Peel-Off Wax", 3400],
  ["Arms & Underarms", "Underarms Rica Botanical Wax", 1600],
  ["Arms & Underarms", "Underarms Strip-Free Bean Wax", 2100],
  ["Arms & Underarms", "Half Arms Wax", 2200],
  ["Arms & Underarms", "Full Arms Wax (Including Underarms)", 3600],
  ["Arms & Underarms", "Full Arms Rica Luxury Wax", 4400],
  ["Legs", "Half Legs Classic Honey Wax", 2800],
  ["Legs", "Half Legs Rica Botanical Wax", 3600],
  ["Legs", "Full Legs Classic Honey Wax", 4600],
  ["Legs", "Full Legs Rica Botanical Wax", 5800],
  ["Body & Intimate", "Midriff / Stomach Wax", 2200],
  ["Body & Intimate", "Full Back Wax", 3800],
  ["Body & Intimate", "Bikini Line Botanical Wax", 3200],
  ["Body & Intimate", "Brazilian Peel-Off Wax", 5800],
  ["Body & Intimate", "Hollywood Peel-Off Wax", 6600],
  ["Body & Intimate", "Full Body Classic Wax Package", 11800],
  ["Body & Intimate", "Full Body Rica Luxury Wax Package", 15500],
  ["Men's Waxing", "Men's Chest & Abdomen Wax", 4800],
  ["Men's Waxing", "Men's Full Back & Shoulders Wax", 5200],
  ["Men's Waxing", "Men's Full Arms Wax", 3900],
  ["Men's Waxing", "Men's Full Legs Wax", 5600],
]);

const MENS_ITEMS = buildCategoryItems("mens-grooming", "Men's grooming", [
  ["Haircuts & Styling", "Gentlemen's Signature Cut & Rinse", 2400],
  ["Haircuts & Styling", "Executive Fade / Skin Fade & Style", 2900],
  ["Haircuts & Styling", "Senior Director Restyle Cut", 3600],
  ["Haircuts & Styling", "Head Shave with Hot Towel Finish", 2200],
  ["Haircuts & Styling", "Express Hair Wash & Blow Style", 1500],
  ["Beard & Shave", "Precision Beard Sculpt & Line-Up", 1400],
  ["Beard & Shave", "Luxury Hot Towel Traditional Shave", 1900],
  ["Beard & Shave", "Beard Spa Conditioning & Oil Ritual", 2400],
  ["Beard & Shave", "Signature Cut + Beard Sculpt Combo", 3400],
  ["Men's Colour", "Express 10-Minute Natural Grey Blending", 3600],
  ["Men's Colour", "Ammonia-Free Global Hair Colour", 4800],
  ["Men's Colour", "Beard Tint & Natural Tone Blend", 1900],
  ["Men's Colour", "Subtle Sunlit Highlights (Men)", 6800],
  ["Men's Hair Treatments", "Anti-Dandruff Scalp Detox Treatment", 4400],
  ["Men's Hair Treatments", "Men's Keratin Frizz Control Smoothing", 11500],
  ["Men's Hair Treatments", "Hair Botox Restorative Ritual (Men)", 7900],
  ["Men's Hair Treatments", "Cooling Menthol Oil Head & Shoulder Massage", 2600],
  ["Men's Facials & Skin", "Charcoal Deep-Cleanse Men's Facial", 6400],
  ["Men's Facials & Skin", "Hydra-Recharge Executive Facial", 9200],
  ["Men's Facials & Skin", "Express Blackhead & Oil Control Clean-Up", 3900],
  ["Men's Facials & Skin", "Men's De-Tan Brightening Ritual", 3400],
  ["Men's Facials & Skin", "Eyebrow Tidy & Unibrow Clean", 650],
  ["Men's Hands & Feet", "Gentlemen's Buff & Clean Manicure", 2400],
  ["Men's Hands & Feet", "Gentlemen's Restorative Sport Pedicure", 3400],
  ["Men's Waxing", "Men's Chest & Abdomen Botanical Wax", 4800],
  ["Men's Waxing", "Men's Full Back & Shoulders Wax", 5200],
  ["Men's Waxing", "Men's Full Arms Wax", 3900],
  ["Men's Waxing", "Men's Full Legs Wax", 5600],
  ["Men's Waxing", "Men's Ear & Nose Hygiene Peel-Off Wax", 1600],
  ["Groom Packages", "The Modern Groom Pre-Wedding Prep", 18500],
  ["Groom Packages", "Wedding Day Groom Dressing & Styling", 25000],
]);

const BRIDAL_ITEMS = buildCategoryItems("bridal", "Bridal", [
  ["Bridal Dressing", "Classic Bridal Dressing (Hair, Makeup & Saree Drape)", 50000, true],
  ["Bridal Dressing", "Gold Signature Bridal Dressing (HD Airbrush + Trial)", 75000],
  ["Bridal Dressing", "Platinum Couture Bridal Dressing (Director Team)", 100000],
  ["Bridal Dressing", "Brides by Aura — Kandyan Complete Artistry", 75000],
  ["Bridal Dressing", "Homecoming / Going-Away Saree & Makeup Dressing", 42000],
  ["Bridal Dressing", "Engagement / Poruwa Ceremony Dressing", 38000],
  ["Bridal Dressing", "Second Look / Reception Touch-Up & Change", 28000],
  ["Bridal Dressing", "Bridal Hair & Makeup Trial Consultation", 15000],
  ["Pre-Bridal Packages (Bride & Groom)", "Essential 1-Week Pre-Bridal Glow Package", 29500],
  ["Pre-Bridal Packages (Bride & Groom)", "Signature 1-Month Complete Pre-Bridal Journey", 58000],
  ["Pre-Bridal Packages (Bride & Groom)", "Luxury Couples Pre-Bridal Ritual (Bride & Groom)", 74000],
  ["Pre-Bridal Packages (Bride & Groom)", "Groom Wedding Day Dressing & Hair Styling", 25000],
  ["Make-Up & Party Dressing", "HD Glamorous Evening Makeup", 12500],
  ["Make-Up & Party Dressing", "Airbrush Red-Carpet Makeup", 16500],
  ["Make-Up & Party Dressing", "Bridesmaid Complete Dressing (Makeup, Hair & Drape)", 18500],
  ["Make-Up & Party Dressing", "Mother of the Bride / Groom Dressing", 16000],
  ["Make-Up & Party Dressing", "Flower Girl Hair & Soft Glow Styling", 6500],
  ["Make-Up & Party Dressing", "Precision Saree Draping Only (Kandyan / Indian)", 4500],
  ["Make-Up & Party Dressing", "Saree Pre-Pleating & Box Folding Service", 3200],
  ["Make-Up & Party Dressing", "False Lashes Application (Mink / Natural)", 2400],
]);

const KIDS_ITEMS = buildCategoryItems("kids", "Kids", [
  ["Kids' Haircuts", "Little Ones' Gentle Haircut (Under 10)", 1600],
  ["Kids' Haircuts", "Junior Haircut & Tidy Wash", 2000],
  ["Kids' Styling", "Kids' Event Curls / Simple Braiding", 1900],
  ["Kids' Styling", "Flower Girl Hair & Fresh Blossom Setting", 3800],
]);

export const ALL_SERVICES: ServiceItem[] = [
  ...HAIR_ITEMS,
  ...SKIN_ITEMS,
  ...NAILS_ITEMS,
  ...BODY_ITEMS,
  ...WAXING_ITEMS,
  ...MENS_ITEMS,
  ...BRIDAL_ITEMS,
  ...KIDS_ITEMS,
];

export const POPULAR_SERVICES: ServiceItem[] = ALL_SERVICES.filter((s) => s.popular);

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getServicesByCategory(slug: CategorySlug): ServiceItem[] {
  return ALL_SERVICES.filter((s) => s.category === slug);
}

export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString("en-LK")}`;
}
