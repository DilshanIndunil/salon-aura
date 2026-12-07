export const BRAND = {
  name: "Salon Aura",
  fullName: "Salon Aura — Kurunegala",
  tagline:
    "Kurunegala's premier unisex salon, bridal sanctuary & beauty academy — bringing calm luxury to every hair, skin, nail, and wedding ritual.",
  flagshipAddress: "No. 89A, Negombo Road, Kurunegala, Sri Lanka",
  hotlineDisplay: "037 222 1743",
  hotlineTel: "+94372221743",
  enquiriesDisplay: "077 555 4422",
  enquiriesTel: "+94775554422",
  whatsappNumber: "94775554422",
  email: "info@salonaura.lk",
  domain: "salonaura.lk",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/search/top?q=Salon%20Aura%20Kurunegala" },
    { label: "Instagram", href: "https://www.instagram.com/explore/search/keyword/?q=Salon%20Aura%20Kurunegala" },
    { label: "TikTok", href: "https://www.tiktok.com/search?q=Salon%20Aura%20Kurunegala" },
    { label: "YouTube", href: "https://www.youtube.com/results?search_query=Salon+Aura+Kurunegala" },
  ],
};

export const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Offers", href: "/offers" },
  { label: "Bridal", href: "/bridal" },
  { label: "Academy", href: "/academy" },
  { label: "Locations", href: "/locations" },
  { label: "Franchise", href: "/franchise" },
  { label: "Our Story", href: "/our-story" },
  { label: "Glow Edit", href: "/blog" },
];

export const MARQUEE_TERMS: { label: string; italic?: boolean }[] = [
  { label: "Haircuts" },
  { label: "Hair Botox", italic: true },
  { label: "Keratin" },
  { label: "Hair colour", italic: true },
  { label: "Facials" },
  { label: "Manicures", italic: true },
  { label: "Pedicures" },
  { label: "Nail art", italic: true },
  { label: "Waxing" },
  { label: "Body polishing", italic: true },
  { label: "Bridal dressing" },
  { label: "Saree draping", italic: true },
  { label: "Men's grooming" },
];

export const VISION_STATS = [
  { value: 2, label: "KURUNEGALA STUDIOS" },
  { value: 214, label: "SERVICES ON OUR MENU" },
  { value: 7, label: "DAYS A WEEK" },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
