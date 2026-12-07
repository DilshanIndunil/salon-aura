"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from "@/data/brand";
import { BrandLogo } from "./BrandLogo";
import { useAppModal } from "./AppContext";
import { MagneticWrap } from "./MotionPrimitives";

const SERVICE_SUBROUTES = [
  "/services",
  "/hair",
  "/skin",
  "/nails",
  "/body",
  "/waxing",
  "/mens-grooming",
  "/kids",
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openBooking } = useAppModal();

  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const isNowStuck = y > 80;
      setStuck(isNowStuck);

      if (y > 260 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    const onFocusIn = () => setHidden(false);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const useLightHeroStyle = isHome && !stuck;
  const navClass = isHome
    ? stuck
      ? `site-nav stuck ${hidden ? "nav-hidden" : ""}`
      : "site-nav hero-mode"
    : `site-nav inner-mode ${hidden && stuck ? "nav-hidden" : ""}`;

  const whatsappQuickHref = buildWhatsAppUrl(
    "Hello Aura Salon, I'd like to enquire about booking an appointment."
  );

  return (
    <>
      {/* Top Utility Announcement Bar */}
      <div className="topbar">
        <div className="topbar-inner">
          <span className="hidden md:inline">SALON AURA KURUNEGALA ·</span>
          <span>
            HOTLINE{" "}
            <a href={`tel:${BRAND.hotlineTel}`} className="underline-offset-2 hover:underline">
              {BRAND.hotlineDisplay}
            </a>
          </span>
          <span>·</span>
          <span>
            <span className="hidden sm:inline">MOBILE &amp; </span>WHATSAPP{" "}
            <a href={`tel:${BRAND.enquiriesTel}`} className="underline-offset-2 hover:underline">
              {BRAND.enquiriesDisplay}
            </a>
          </span>
        </div>
      </div>

      {/* Primary Smart Headroom Navigation Bar */}
      <header className={navClass}>
        <div className="wrap nav-inner">
          <Link href="/" aria-label="Aura Salon Home" className="shrink-0">
            <BrandLogo variant={useLightHeroStyle ? "light" : "purple"} />
          </Link>

          <nav className="nav-links desktop-nav-only" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/services"
                  ? SERVICE_SUBROUTES.some(
                      (r) => pathname === r || pathname.startsWith(`${r}/`)
                    )
                  : pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticWrap className="desktop-nav-only">
              <button
                type="button"
                onClick={() => openBooking()}
                className={`btn ${useLightHeroStyle ? "btn-white" : "btn-aub"}`}
              >
                BOOK AN APPOINTMENT
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-current/25 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-In Drawer */}
      <div
        className={`mobile-drawer ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex items-center justify-between pb-6 border-b border-[var(--line)]">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <BrandLogo variant="purple" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile menu"
            className="w-10 h-10 flex items-center justify-center border border-[var(--line)] text-[var(--ink)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col py-6 gap-1 flex-1" aria-label="Mobile navigation">
          {[{ label: "Home", href: "/" }, ...NAV_ITEMS].map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.3 }}
                className={`py-2 border-b border-[var(--line)]/60 flex items-center justify-between ${
                  active ? "text-[var(--aub)]" : "text-[var(--ink)]"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs tracking-widest uppercase font-sans text-[var(--muted)]">
                  →
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 pt-4">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openBooking();
            }}
            className="btn btn-aub w-full py-4"
          >
            BOOK AN APPOINTMENT
          </button>
          <p className="text-center text-xs text-[var(--muted)]">
            89A Negombo Rd, Kurunegala · Hotline {BRAND.hotlineDisplay}
          </p>
        </div>
      </div>

      {/* Fixed 5-Slot Mobile Bottom App Bar */}
      <nav className="mobile-bottom-bar" aria-label="Quick links">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase ${
            pathname === "/" ? "text-[var(--aub)]" : "text-[var(--muted)]"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <Link
          href="/services"
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase ${
            pathname.startsWith("/services") ? "text-[var(--aub)]" : "text-[var(--muted)]"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Services</span>
        </Link>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase bg-[var(--aub)] text-white cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book</span>
        </button>
        <Link
          href="/locations"
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase ${
            pathname.startsWith("/locations") ? "text-[var(--aub)]" : "text-[var(--muted)]"
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Locations</span>
        </Link>
        <a
          href={whatsappQuickHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase text-[var(--whatsapp)]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  );
}
