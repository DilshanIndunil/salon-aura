"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/brand";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

const KIDS_CARDS = [
  {
    num: "01",
    title: "Kids' haircut",
    priceHint: "From LKR 1,600",
    description:
      "Patient, gentle trims and neat school haircuts tailored for comfort — whether it's a toddler's very first trim or a crisp back-to-school refresh.",
    whatsappMsg: "Hi Aura Salon, I'd like to enquire about a Kids' Haircut appointment.",
  },
  {
    num: "02",
    title: "Simple styling",
    priceHint: "From LKR 1,900",
    description:
      "Soft curls, flower-girl braids, and tidy celebration styling for weddings, recitals, birthdays, and family portraits without harsh heat.",
    whatsappMsg: "Hi Aura Salon, I'd like to enquire about Kids' Simple Event Styling.",
  },
  {
    num: "03",
    title: "Family appointment",
    priceHint: "Coordinated slots",
    description:
      "Book parent and child side-by-side in one smooth visit so everyone leaves refreshed without juggling multiple salon trips.",
    whatsappMsg: "Hi Aura Salon, I'd like to arrange a Family Salon Appointment.",
  },
];

export default function KidsPage() {
  const { openBooking } = useAppModal();

  return (
    <>
      <section className="page-hero">
        <ParallaxImage
          src="/images/hero-services.jpg"
          alt="Aura Kids Haircuts and Styling"
          factor={0.12}
        />
        <div className="page-hero-scrim" />
        <div className="wrap relative z-10 py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> AURA LITTLE ONES
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["Gentle cuts", "for little smiles."]}
            />
            <p className="lead on-dark">
              Friendly, unhurried stylists who make first trims, school cuts, and family
              celebration styling calm and joyful across all 18 Aura salons.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => openBooking({ service: "Kids" })}
                  className="btn btn-white"
                >
                  BOOK KIDS APPOINTMENT <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
            </div>
          </div>

          <p className="text-xs text-[var(--muted)] mt-6">
            * Kids&apos; prices vary by age, hair length, and branch. Tap Enquire on WhatsApp
            for immediate rates and family-slot availability at your nearest Aura salon.
          </p>
        </div>
      </section>

      <section className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -bottom-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> FAMILY-FIRST CARE
              </div>
              <SplitHeading
                as="h2"
                lines={["Simple, calm", "salon visits."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Unhurried appointments designed for toddlers, school-age kids, and busy
              parents looking to book side-by-side in one visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--line)] bg-white/85">
            {KIDS_CARDS.map((card, idx) => (
              <Reveal
                key={card.num}
                delayMs={idx * 90}
                className="relative border-r border-b border-[var(--line)] p-8 sm:p-10 flex flex-col justify-between gap-8"
              >
                <span
                  aria-hidden="true"
                  style={{ fontFamily: "var(--serif)", fontSize: "88px", lineHeight: 0.85 }}
                  className="absolute top-4 right-5 text-[var(--aub)]/8 select-none"
                >
                  {card.num}
                </span>

                <div className="space-y-3 relative z-10">
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--purple)]">
                    {card.priceHint}
                  </span>
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.12 }}
                    className="text-[var(--ink)]"
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 relative z-10">
                  <a
                    href={buildWhatsAppUrl(card.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn-outline"
                  >
                    <span>ENQUIRE ON WHATSAPP</span>
                    <span className="pill-arrow">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="text-xs text-[var(--muted)] mt-6">
            * Kids&apos; prices vary by age, hair length, and branch. Tap Enquire on WhatsApp
            for immediate rates and family-slot availability at your nearest Aura salon.
          </p>
        </div>
      </section>

      <ClosingCta
        eyebrow="FAMILY SALON VISITS"
        line1="Book a calm visit"
        line2="for the whole family."
        primaryLabel="BOOK FAMILY SLOT"
        primaryService="Kids"
        secondaryLabel="FIND YOUR NEAREST SALON"
        secondaryHref="/locations"
      />
    </>
  );
}
