import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salon Offers & Deals",
  description:
    "Seasonal bridal & colour campaigns, Botox Hair Spa published pricing from LKR 9,300 & branch promotions at Aura Salon Sri Lanka.",
};

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
