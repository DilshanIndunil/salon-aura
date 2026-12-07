import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Skin Care & Facial Prices",
  description:
    "Korean Glass Skin facials, botanical hydration, brightening de-tan rituals, eye care & precision brow threading across 18 Aura salons.",
};

export default function SkinPage() {
  const meta = getCategoryMeta("skin")!;
  const items = getServicesByCategory("skin");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
