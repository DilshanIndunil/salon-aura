import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SALON_LOCATIONS,
  getLocationBySlug,
  getNearestLocations,
} from "@/data/locations";
import { LocationDetailClient } from "@/components/LocationDetailClient";

export function generateStaticParams() {
  return SALON_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return { title: "Salon Not Found" };
  const branchLabel = loc.name.toLowerCase().includes(loc.area.toLowerCase())
    ? `${loc.name} | Unisex Salon in ${loc.area}, Sri Lanka`
    : `${loc.name} (${loc.area}) | Unisex Salon in Sri Lanka`;
  return {
    title: { absolute: branchLabel },
    description: `Visit ${loc.name} at ${loc.address}. Call ${loc.phone}, view live map, explore all beauty & grooming services, or book online.`,
  };
}

export default async function SingleLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const nearby = getNearestLocations(location, 3);
  return <LocationDetailClient location={location} nearby={nearby} />;
}
