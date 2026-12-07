import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salon AURA Beauty Academy — Kurunegala",
  description:
    "Hands-on hairdressing, couture bridal dressing, hair colour science, skin therapy, nail extensions & barbering courses at Salon AURA & Academy, 89A Negombo Road, Kurunegala.",
};

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
