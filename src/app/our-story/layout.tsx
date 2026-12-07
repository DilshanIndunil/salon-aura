import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Two generations, one vision — discover the founders, philosophy, corporate film & pillars behind Aura Salon Sri Lanka.",
};

export default function OurStoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
