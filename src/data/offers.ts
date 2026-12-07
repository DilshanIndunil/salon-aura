export interface CampaignOffer {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  highlights: string[];
  bookingCategory: string;
  priceLink: string;
  priceLinkLabel: string;
}

export const SEASONAL_OFFERS: CampaignOffer[] = [
  {
    id: "bridal-beauty",
    eyebrow: "SEASONAL BRIDAL EDIT",
    title: "Bridal Beauty, Curated Early",
    subtitle:
      "Reserve your wedding date across any Aura flagship and receive a complimentary pre-bridal skin consultation and custom timeline plan.",
    image: "/images/service-bridal.jpg",
    highlights: [
      "Classic, Gold & Platinum bridal dressing packages from LKR 50,000",
      "Complimentary brow mapping & skin glow blueprint for 2026 brides",
      "Coordinated groom & retinue dressing rates under one roof",
    ],
    bookingCategory: "Bridal",
    priceLink: "/bridal",
    priceLinkLabel: "VIEW BRIDAL PRICES",
  },
  {
    id: "dare-to-go-bolder",
    eyebrow: "COLOUR CAMPAIGN",
    title: "Dare to Go Bolder",
    subtitle:
      "Dimensional espresso-caramel balayage, luminous gloss toners, and ammonia-free global colour crafted for healthy mirror shine.",
    image: "/images/offer-hair-colour.jpg",
    highlights: [
      "Complimentary nourishing bond-protect mask with full balayage sessions",
      "Tailored warm & cool undertones formulated for Sri Lankan hair",
      "Published, transparent pricing before the first brushstroke",
    ],
    bookingCategory: "Hair",
    priceLink: "/hair",
    priceLinkLabel: "VIEW HAIR COLOUR PRICES",
  },
];

export const HAIR_BOTOX_TIERS = [
  { length: "Short Hair", detail: "Above shoulder length", price: "LKR 9,300" },
  { length: "Medium Hair", detail: "Shoulder to mid-back", price: "LKR 14,200" },
  { length: "Long Hair", detail: "Below mid-back", price: "LKR 20,500" },
];

export const BRANCH_PROMOS = [
  {
    title: "Hair & colour",
    eyebrow: "WEEKDAY & COMBO SAVERS",
    description:
      "Ask your closest Aura branch about weekday blowout duos, keratin + trim pairings, and seasonal gloss upgrades.",
    whatsappMsg: "Hi Aura Salon, I'd like to ask about current Hair & Colour offers at my nearest branch.",
  },
  {
    title: "Skin & body",
    eyebrow: "GLOW & RESET PACKAGES",
    description:
      "Discover branch-exclusive facial + threading combos, glass-skin ritual bundles, and botanical body polish perks.",
    whatsappMsg: "Hi Aura Salon, I'd like to ask about current Skin & Body offers at my nearest branch.",
  },
  {
    title: "Nails & bridal",
    eyebrow: "CELEBRATION READY",
    description:
      "Check manicure-pedicure spa savings, gel extension art upgrades, and group retinue booking privileges.",
    whatsappMsg: "Hi Aura Salon, I'd like to ask about current Nails & Bridal offers at my nearest branch.",
  },
];
