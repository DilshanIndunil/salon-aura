import type { Metadata } from "next";
import { getCategoryMeta, getServicesByCategory } from "@/data/services";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";

export const metadata: Metadata = {
  title: "Nail Care, Gel & Extensions Prices",
  description:
    "Classic & spa manicures, pedicures, soak-off gel polish, BIAB, acrylic extensions & custom bridal nail art at Aura Salon Sri Lanka.",
};

export default function NailsPage() {
  const meta = getCategoryMeta("nails")!;
  const items = getServicesByCategory("nails");
  return <CategoryPageTemplate meta={meta} items={items} />;
}
