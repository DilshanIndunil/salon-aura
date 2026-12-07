"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { BRANCH_PROMOS, HAIR_BOTOX_TIERS, SEASONAL_OFFERS } from "@/data/offers";
import { buildWhatsAppUrl } from "@/data/brand";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  TiltCard,
  WipeReveal,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

export default function OffersPage() {
  const { openBooking } = useAppModal();

  return (
    <>
      {/* 1. Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/offer-hair-colour.jpg"
          alt="Aura Salon Offers & Deals"
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> OFFERS &amp; DEALS
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["This month", "at Aura."]}
            />
            <p className="lead on-dark">
              Seasonal beauty edits, signature Hair Botox published pricing, and curated
              branch promotions across Sri Lanka.
            </p>
            <div className="mt-8">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => openBooking({ note: "Enquiring about current monthly offers." })}
                  className="btn btn-white"
                >
                  CLAIM AN OFFER <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Seasonal Offers Showcase */}
      <section className="py-20 sm:py-26 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> LIMITED-TIME SAVINGS
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["Curated edits", "for the season."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Seasonal offers are valid across participating Aura salons during published
              campaign windows and cannot usually be combined with other vouchers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SEASONAL_OFFERS.map((offer, idx) => (
              <Reveal
                key={offer.id}
                delayMs={idx * 100}
                className="offer-card border border-[var(--line)] bg-[var(--warm)] flex flex-col overflow-hidden"
              >
                <TiltCard className="h-[320px] rounded-none">
                  {offer.id === "bridal-beauty" ? (
                    <>
                      <img
                        src="/images/service-bridal-mobile.jpg"
                        alt={offer.title}
                        className="md:hidden w-full h-full object-cover object-top"
                      />
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="hidden md:block w-full h-full object-cover object-[center_18%]"
                      />
                    </>
                  ) : (
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                  <div className="visual-card-scrim" />
                  <div className="absolute bottom-6 left-6 right-6 z-10">
                    <div className="eyebrow on-dark">
                      <span className="eyebrow-spark">✦</span> {offer.eyebrow}
                    </div>
                    <h3
                      style={{ fontFamily: "var(--serif)", fontSize: "34px", lineHeight: 1.08 }}
                      className="text-white mt-2"
                    >
                      {offer.title}
                    </h3>
                  </div>
                </TiltCard>

                <div className="p-7 sm:p-9 flex flex-col justify-between flex-1 gap-6">
                  <div className="space-y-4">
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {offer.subtitle}
                    </p>
                    <ul className="space-y-2.5">
                      {offer.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink)]"
                        >
                          <Check className="w-4 h-4 text-[var(--aub)] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          service: offer.bookingCategory,
                          note: `Offer enquiry: ${offer.title}`,
                        })
                      }
                      className="btn btn-aub w-full sm:w-auto"
                    >
                      BOOK {offer.bookingCategory.toUpperCase()}{" "}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <Link href={offer.priceLink} className="btn btn-outline w-full sm:w-auto">
                      {offer.priceLinkLabel}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Hair Botox Pricing Split Band */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--aub)] text-white">
        <WipeReveal className="relative min-h-[420px] lg:min-h-[560px] overflow-hidden">
          <img
            src="/images/hair-botox.jpg"
            alt="Botox Hair Spa"
            className="w-full h-full object-cover"
          />
        </WipeReveal>

        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-16 sm:py-22">
          <div className="w-full max-w-lg space-y-6">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> HAIR SPA · PUBLISHED PRICING
            </div>
            <SplitHeading
              as="h2"
              onDark
              lines={["Botox Hair Spa"]}
              accentLineIndex={0}
              className="display"
            />
            <p className="lead on-dark">
              Restorative amino-protein infusion that seals split cuticles, calms frizz,
              and delivers mirror-gloss softness without harsh chemicals.
            </p>

            <div className="border-t border-white/20 pt-2">
              {HAIR_BOTOX_TIERS.map((tier) => (
                <div
                  key={tier.length}
                  className="flex items-center justify-between py-4 border-b border-white/15"
                >
                  <div>
                    <div
                      style={{ fontFamily: "var(--serif)", fontSize: "23px" }}
                      className="text-white"
                    >
                      {tier.length}
                    </div>
                    <div className="text-xs text-white/65">{tier.detail}</div>
                  </div>
                  <div className="text-lg font-semibold text-[var(--orchid)]">
                    {tier.price}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: "Hair",
                      note: "Booking Botox Hair Spa (published pricing).",
                    })
                  }
                  className="btn btn-white"
                >
                  BOOK HAIR BOTOX <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Branch Promotions 3-Card Grid */}
      <section className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -left-24 -bottom-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> LOCAL SALON PRIVILEGES
            </div>
            <SplitHeading
              as="h2"
              lines={["Ask what's on", "at your branch."]}
              className="display mt-3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--line)] bg-white/85">
            {BRANCH_PROMOS.map((promo, idx) => (
              <Reveal
                key={promo.title}
                delayMs={idx * 90}
                className="border-r border-b border-[var(--line)] p-8 sm:p-10 flex flex-col justify-between gap-8"
              >
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--purple)]">
                    {promo.eyebrow}
                  </div>
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.12 }}
                    className="text-[var(--ink)]"
                  >
                    {promo.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {promo.description}
                  </p>
                </div>

                <div>
                  <a
                    href={buildWhatsAppUrl(promo.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn-outline"
                  >
                    <span>ASK ON WHATSAPP</span>
                    <span className="pill-arrow">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <ClosingCta
        eyebrow="FIND THE RIGHT OFFER"
        line1="Let's match your visit"
        line2="to this month's best value."
        primaryLabel="CHECK & BOOK"
        secondaryLabel="VIEW ALL SERVICES"
        secondaryHref="/services"
      />
    </>
  );
}
