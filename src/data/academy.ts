export type AcademyCategory = "ALL" | "DIPLOMA" | "BRIDAL" | "HAIR & SKIN" | "NAILS & GROOMING";

export interface AcademyCourse {
  id: string;
  num: string;
  title: string;
  category: Exclude<AcademyCategory, "ALL">;
  level: string;
  duration: string;
  schedule: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: "diploma-hair-beauty",
    num: "01",
    title: "Complete Hairdressing & Beauty Culture Diploma",
    category: "DIPLOMA",
    level: "FOUNDATION TO PRO",
    duration: "6 Months",
    schedule: "Weekday & Weekend Batches",
    summary:
      "Our flagship all-in-one career programme covering modern salon cuts, colour science, skin facials, waxing, nail care, hygiene, and client consultation.",
    modules: [
      "Precision ladies' & unisex cutting, blow-drying & finishing",
      "Hair colour theory, grey coverage, keratin & Hair Botox rituals",
      "Skin analysis, facial massage, threading & botanical waxing",
      "Live supervised floor hours & salon business fundamentals",
    ],
    outcome: "Salon-ready stylist & beautician certification",
  },
  {
    id: "bridal-artistry",
    num: "02",
    title: "Couture Bridal Dressing & Saree Artistry",
    category: "BRIDAL",
    level: "SPECIALIST COURSE",
    duration: "3 Months",
    schedule: "Small-Group Studio Sessions",
    summary:
      "Master timeless Sri Lankan Kandyan, Indian, and contemporary modern bridal dressing — from flawless long-wear complexion work to traditional jewellery & jasmine setting.",
    modules: [
      "Kandyan Osariya, Indian & modern saree pleating and box-folding",
      "HD & airbrush bridal complexion tailored to Sri Lankan undertones",
      "Traditional bridal chignons, fresh jasmine & veil architecture",
      "Final assessed bridal portfolio photoshoot at our flagship",
    ],
    outcome: "Certified bridal artist with live portfolio",
  },
  {
    id: "hair-colour-chemical",
    num: "03",
    title: "Hair Colour, Balayage & Smoothing Science",
    category: "HAIR & SKIN",
    level: "ADVANCED MASTERCLASS",
    duration: "6 Weeks",
    schedule: "Practical Intensive",
    summary:
      "Deep technical mastery for aspiring colourists and working stylists wanting confident results with dimensional balayage, toning, Keratin, Nanoplastia, and Hair Botox.",
    modules: [
      "Undertone neutralisation, bleach safety & bond-repair formulas",
      "Hand-painted espresso-caramel balayage & face-framing foils",
      "Hair Botox, Brazilian Keratin & frizz-control consultation",
      "Troubleshooting damaged or previously coloured hair",
    ],
    outcome: "Advanced colour & treatment specialist certificate",
  },
  {
    id: "clinical-skin-aesthetics",
    num: "04",
    title: "Aesthetics, Glow Facials & Skin Care Therapy",
    category: "HAIR & SKIN",
    level: "SPECIALIST COURSE",
    duration: "8 Weeks",
    schedule: "Weekday & Saturday Batches",
    summary:
      "Learn structured skin diagnostics, tropical hydration protocols, Korean glass-skin layering, gentle botanical peels, and serene spa facial techniques.",
    modules: [
      "Skin anatomy, barrier health & tropical climate routines",
      "Deep-cleanse, hydro-infusion & brightening facial protocols",
      "Brow sculpting, lamination, tinting & eye-contour care",
      "Hygiene, tool sterilisation & bespoke home-care prescribing",
    ],
    outcome: "Certified skin care & facial therapist",
  },
  {
    id: "luxury-nail-tech",
    num: "05",
    title: "Luxury Nail Technician & Sculpted Extensions",
    category: "NAILS & GROOMING",
    level: "CAREER CERTIFICATE",
    duration: "6 Weeks",
    schedule: "Hands-On Bench Training",
    summary:
      "Precision cuticle craft, flawless gel polish application, BIAB natural overlays, acrylic & hard-gel extensions, and editorial bridal nail art.",
    modules: [
      "Dry & spa manicure/pedicure architecture & e-file safety",
      "Soak-off gel colour, BIAB builder overlays & French ombre",
      "Sculpted hard-gel, Soft Gel-X & acrylic extensions + infills",
      "Minimalist line art, chrome finishes & 3D bridal nail styling",
    ],
    outcome: "Certified nail artist ready for studio or freelance work",
  },
  {
    id: "mens-grooming-barber",
    num: "06",
    title: "Modern Gentlemen's Grooming & Barbering",
    category: "NAILS & GROOMING",
    level: "CAREER CERTIFICATE",
    duration: "6 Weeks",
    schedule: "Weekday & Evening Options",
    summary:
      "Craft sharp executive tapers, clean skin fades, sculpted beard geometry, hot-towel shaves, and natural grey blending for modern Sri Lankan men.",
    modules: [
      "Clipper-over-comb, skin fades, scissor texture & crown control",
      "Precision beard line-up, razor craft & hot-towel rituals",
      "10-minute natural grey blending & scalp detox treatments",
      "Men's express facials & confident client consultation",
    ],
    outcome: "Certified modern barber & men's grooming stylist",
  },
];

export const ACADEMY_BADGES = [
  "89A NEGOMBO RD CAMPUS",
  "SMALL-BATCH MENTORSHIP",
  "LIVE SALON PRACTICUMS",
  "PORTFOLIO PHOTOSHOOT",
  "STARTER KIT GUIDANCE",
  "CERTIFIED GRADUATION",
];

export const ACADEMY_JOURNEY = [
  {
    num: "01",
    title: "Course consultation",
    desc: "Speak with our Kurunegala academy coordinator to choose the track that fits your skill level, schedule, and career goal.",
  },
  {
    num: "02",
    title: "Theory & live demos",
    desc: "Learn structured foundations alongside close-up demonstrations from senior hair, bridal, skin, and nail mentors.",
  },
  {
    num: "03",
    title: "Live studio practice",
    desc: "Build real speed and confidence through supervised hands-on practice inside our active Negombo Road flagship studio.",
  },
  {
    num: "04",
    title: "Assessment & certification",
    desc: "Complete your final practical showcase, graduate with your Salon AURA Academy certificate, and step into your career.",
  },
];
