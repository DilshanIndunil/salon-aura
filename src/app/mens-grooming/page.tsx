import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Men's Grooming Services & Prices",
  description:
    "Executive haircuts, precision fades, beard sculpting, natural grey blending, charcoal facials & groom packages at Aura Salon.",
};

export default function MensGroomingPage() {
  const meta = getCategoryMeta("mens-grooming")!;
  const items = getServicesByCategory("mens-grooming");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
