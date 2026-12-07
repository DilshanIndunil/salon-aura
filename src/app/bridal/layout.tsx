import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bridal Makeup, Hair & Dressing",
  description:
    "Bespoke Kandyan, Indian & modern bridal artistry, pre-bridal packages, groom dressing & published bridal prices at Aura Salon.",
};

export default function BridalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
