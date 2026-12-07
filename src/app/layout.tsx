import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { GlobalMotionEngine, ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { CorporateFilmModal } from "@/components/CorporateFilmModal";

export const metadata: Metadata = {
  metadataBase: new URL("https://salonaura.lk"),
  title: {
    default: "Salon Aura — Kurunegala | Hair, Skin, Nails, Body & Bridal",
    template: "%s | Salon Aura Kurunegala",
  },
  description:
    "Kurunegala's premier unisex salon, bridal sanctuary & beauty academy at 89A Negombo Road & 507 Puttalam Road. Explore 214 published beauty & grooming services.",
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "Salon Aura — Kurunegala",
    title: "Salon Aura — Kurunegala | Hair, Skin, Nails, Body & Bridal",
    description:
      "Published prices, bridal couture, unisex hair & skin rituals at 89A Negombo Road & 507 Puttalam Road, Kurunegala.",
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1600,
        height: 900,
        alt: "Salon Aura Kurunegala Editorial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salon Aura — Kurunegala | Hair, Skin, Nails, Body & Bridal",
    description:
      "Explore 214 published beauty & grooming services at Salon Aura Kurunegala.",
    images: ["/images/hero-home.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AppProvider>
          <GlobalMotionEngine />
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <BookingModal />
          <CorporateFilmModal />
        </AppProvider>
      </body>
    </html>
  );
}
