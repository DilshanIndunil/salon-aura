import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Botanical Waxing Services & Prices",
  description:
    "Gentle Rica botanical wax, honey wax, and strip-free peel-off waxing for face, arms, legs, full body & men's waxing.",
};

export default function WaxingPage() {
  const meta = getCategoryMeta("waxing")!;
  const items = getServicesByCategory("waxing");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
