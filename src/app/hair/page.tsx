import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Hair Services & Published Prices",
  description:
    "Explore Aura Salon Sri Lanka hair cuts, Hair Botox, Brazilian Keratin, balayage, hair colour & scalp therapy with published LKR prices.",
};

export default function HairPage() {
  const meta = getCategoryMeta("hair")!;
  const items = getServicesByCategory("hair");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
