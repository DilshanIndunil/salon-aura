import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salon Services & Prices",
  description:
    "Explore all 8 beauty & grooming categories and 214 published LKR prices across 18 Aura salons in Sri Lanka.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
