"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageCircle } from "lucide-react";
import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from "@/data/brand";
import { BrandLogo, BrandWatermark } from "./BrandLogo";

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Salon Aura Kurunegala, I'd like to enquire about your services and appointments."
  );

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="relative overflow-hidden bg-[var(--plum)] text-white pt-20 pb-10">
        <BrandWatermark
          tone="dark"
          className="absolute -right-24 -bottom-24 w-[420px] h-[420px] opacity-80"
        />

        <div className="wrap relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/12">
            {/* Col 1: Brand */}
            <div className="space-y-5">
              <Link href="/" aria-label="Salon Aura Kurunegala">
                <BrandLogo variant="light" />
              </Link>
              <p className="text-sm leading-relaxed text-[#dfd6cc] max-w-xs">
                {BRAND.tagline}
              </p>
              <p className="text-xs text-[#c7b9aa] leading-relaxed">
                {BRAND.flagshipAddress}
              </p>
            </div>

            {/* Col 2: Explore */}
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--orchid)] mb-5">
                Explore
              </h3>
              <ul className="space-y-1.5 sm:space-y-3 text-sm text-[#eee7df]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1.5 sm:py-0 hover:text-[var(--orchid)] transition-colors"
                    >
                      {item.label === "Glow Edit" ? "The Glow Edit" : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact */}
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--orchid)] mb-5">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-[#eee7df]">
                <li>
                  <span className="text-[#bfb3a6] block text-xs">Hotline (Negombo Rd)</span>
                  <a
                    href={`tel:${BRAND.hotlineTel}`}
                    className="hover:text-[var(--orchid)] transition-colors"
                  >
                    {BRAND.hotlineDisplay}
                  </a>
                </li>
                <li>
                  <span className="text-[#bfb3a6] block text-xs">Mobile &amp; WhatsApp</span>
                  <a
                    href={`tel:${BRAND.enquiriesTel}`}
                    className="hover:text-[var(--orchid)] transition-colors"
                  >
                    {BRAND.enquiriesDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-[var(--orchid)] transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li>
                  <Link
                    href="/locations"
                    className="underline underline-offset-4 hover:text-[var(--orchid)] transition-colors"
                  >
                    Find a salon
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Follow (Arrows removed per user request) */}
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--orchid)] mb-5">
                Follow
              </h3>
              <ul className="space-y-1.5 sm:space-y-3 text-sm text-[#eee7df]">
                {BRAND.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 sm:py-0 hover:text-[var(--orchid)] transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#bfb3a6] lg:pr-40">
            <p>
              © {new Date().getFullYear()} {BRAND.fullName}. Published prices are starting rates
              and may vary slightly by hair length, density, or customisation.
            </p>
            <div className="flex items-center gap-5 shrink-0">
              <Link
                href="/terms-and-conditions"
                className="inline-block py-2 sm:py-0 hover:text-white transition-colors"
              >
                Terms
              </Link>
              <span className="opacity-40">·</span>
              <Link
                href="/privacy-policy"
                className="inline-block py-2 sm:py-0 hover:text-white transition-colors"
              >
                Privacy
              </Link>
              <span className="opacity-40">·</span>
              <span className="text-[#dfd6cc]">Kurunegala, Sri Lanka</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Controls: Back to Top + WhatsApp Pill */}
      <div className="desktop-nav-only fixed right-6 bottom-6 z-[920] flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className={`w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-[var(--line)] text-[var(--aub)] shadow-[0_8px_22px_rgba(27,21,18,0.14)] flex items-center justify-center hover:bg-[var(--aub)] hover:text-white hover:border-[var(--aub)] transition-all duration-300 cursor-pointer ${
            showTop
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          style={{ color: "#ffffff" }}
          className="inline-flex items-center gap-2.5 bg-[#0fa968] hover:bg-[#0c8e57] !text-white px-5 py-3 rounded-full shadow-[0_12px_28px_rgba(15,169,104,0.34)] transition-all duration-300 hover:-translate-y-0.5 text-[13px] font-semibold tracking-[0.02em]"
        >
          <MessageCircle className="w-4 h-4 text-white stroke-white fill-white/15" />
          <span className="text-white">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
