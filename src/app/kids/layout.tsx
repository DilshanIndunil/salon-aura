import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kids' Haircuts & Styling",
  description:
    "Gentle kids' haircuts, simple celebration styling & side-by-side family appointments across 18 Aura salons in Sri Lanka.",
};

export default function KidsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
