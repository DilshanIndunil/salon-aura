import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Body Scrub, Polishing & Foot Spa Prices",
  description:
    "Botanical body polishing, aromatherapy relaxation rituals, warm stone back therapy & reflexology foot spa at Aura Salon Sri Lanka.",
};

export default function BodyPage() {
  const meta = getCategoryMeta("body")!;
  const items = getServicesByCategory("body");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
