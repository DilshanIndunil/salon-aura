import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kurunegala Salon Locations",
  description:
    "Visit Salon AURA & Academy at 89A Negombo Road or Salon AURA+ at 507 Puttalam Road, Kurunegala with live maps, phone contacts & directions.",
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
