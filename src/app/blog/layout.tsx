import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Glow Edit: Hair, Skin & Grooming Tips",
  description:
    "Editorial beauty guides from Aura Salon specialists covering Hair Botox vs Keratin, bridal timelines, glass skin & men's grooming.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
