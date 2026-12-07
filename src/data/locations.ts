export interface SalonLocation {
  slug: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  phoneTel: string;
  whatsappTel?: string;
  hours: string;
  status: "open" | "opening-soon";
  lat: number;
  lng: number;
  facebookUrl: string;
  highlights: string[];
}

export const SALON_LOCATIONS: SalonLocation[] = [
  {
    slug: "negombo-road-kurunegala",
    name: "Salon AURA & Academy — Negombo Road",
    area: "Kurunegala Town",
    address: "No. 89A, Negombo Road, Kurunegala, Sri Lanka",
    phone: "037 222 1743",
    phoneTel: "+94372221743",
    whatsappTel: "94775554422",
    hours: "Open daily · Call 037 222 1743 to confirm slot",
    status: "open",
    lat: 7.4832,
    lng: 80.3586,
    facebookUrl: "https://www.facebook.com/search/top?q=Salon%20Aura%20Kurunegala",
    highlights: [
      "Flagship Bridal Sanctuary",
      "Salon AURA Beauty Academy",
      "Complete Unisex Hair & Skin Floor",
    ],
  },
  {
    slug: "puttalam-road-kurunegala",
    name: "Salon AURA + — Puttalam Road",
    area: "Kurunegala",
    address: "No. 507, Puttalam Road, Kurunegala, Sri Lanka",
    phone: "071 081 5414",
    phoneTel: "+94710815414",
    whatsappTel: "94710815414",
    hours: "Open daily · Call 071 081 5414 for appointments",
    status: "open",
    lat: 7.4926,
    lng: 80.3522,
    facebookUrl: "https://www.facebook.com/search/top?q=Salon%20Aura%20Kurunegala",
    highlights: [
      "Salon AURA+ Modern Studio",
      "Hair Botox & Smoothing Bar",
      "Men's Grooming & Facial Suites",
    ],
  },
];

export function getLocationBySlug(slug: string): SalonLocation | undefined {
  return SALON_LOCATIONS.find((loc) => loc.slug === slug);
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function getNearestLocations(
  target: SalonLocation,
  count = 3
): { location: SalonLocation; distanceKm: number }[] {
  return SALON_LOCATIONS.filter((l) => l.slug !== target.slug)
    .map((location) => ({
      location,
      distanceKm: haversineKm(target.lat, target.lng, location.lat, location.lng),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, count);
}

export function getGoogleMapsEmbedUrl(loc: SalonLocation): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    `${loc.name}, ${loc.address}`
  )}&z=15&output=embed`;
}

export function getGoogleMapsDirectionsUrl(loc: SalonLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;
}
