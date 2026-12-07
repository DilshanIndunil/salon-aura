"use client";

import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getServicesByCategory } from "@/data/services";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "@/components/MotionPrimitives";
import { PriceDirectory } from "@/components/PriceDirectory";
import { ClosingCta } from "@/components/ClosingCta";

const BRIDAL_STEPS = [
  {
    num: "01",
    title: "Consultation",
    description:
      "Meet your senior bridal director to discuss your saree, jewellery, skin undertone, veil or jasmine styling, and transparent package selection.",
  },
  {
    num: "02",
    title: "Pre-bridal",
    description:
      "Follow a serene 4-to-12-week glow calendar covering hydro-infusion facials, bond-repair hair rituals, botanical body polishing, and trial precision.",
  },
  {
    num: "03",
    title: "The big day",
    description:
      "Unhurried, whisper-calm wedding morning execution for bride, groom, and retinue — crafted to photograph timelessly from Poruwa to final dance.",
  },
];

export default function BridalPage() {
  const { openBooking } = useAppModal();
  const bridalServices = getServicesByCategory("bridal");

  return (
    <>
      {/* 1. Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/service-bridal.jpg"
          mobileSrc="/images/service-bridal-mobile.jpg"
          mobileClassName="object-top"
          alt="Aura Bridal Artistry"
          factor={0.035}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 pt-60 pb-12 sm:py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> AURA BRIDAL
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["From first glow", "to final vow."]}
            />
            <p className="lead on-dark">
              Bespoke Kandyan, Indian, and modern bridal dressing, luminous pre-bridal
              preparation, and coordinated groom &amp; retinue artistry with clear published
              packages.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: "Bridal",
                      note: "Bridal consultation enquiry",
                    })
                  }
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK BRIDAL CONSULTATION <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <a href="#bridal-prices" className="btn btn-outline-light w-full sm:w-auto">
                VIEW BRIDAL MENU <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Step Editorial Bridal Journey */}
      <section className="py-20 sm:py-26 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> YOUR BRIDAL JOURNEY
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["Three calm chapters", "to wedding morning."]}
                className="display mt-3"
              />
            </div>
            <Reveal delayMs={100}>
              <p className="lead lg:max-w-md">
                Every bride receives a dedicated plan built around her exact ceremony timing,
                outfit palette, and natural skin luminosity.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--line)] md:divide-x divide-y md:divide-y-0 divide-[var(--line)]">
            {BRIDAL_STEPS.map((step, idx) => (
              <Reveal
                key={step.num}
                delayMs={idx * 90}
                className="py-10 md:px-9 first:md:pl-0 last:md:pr-0 space-y-6 bg-white"
              >
                <div
                  style={{ fontFamily: "var(--serif)", fontSize: "58px", lineHeight: 0.9 }}
                  className="text-[var(--purple)]"
                >
                  {step.num}
                </div>
                <div className="space-y-3 pt-2">
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.12 }}
                    className="text-[var(--ink)]"
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Published Bridal Menu */}
      <section id="bridal-prices" className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -top-24 w-[430px] h-[430px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> PUBLISHED BRIDAL MENU
              </div>
              <SplitHeading
                as="h2"
                lines={["Bridal packages", "& transparent rates."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Explore bridal dressing, bride &amp; groom pre-bridal journeys, and party /
              retinue dressing — all published upfront.
            </p>
          </div>

          <PriceDirectory items={bridalServices} mode="category" defaultLimit={24} />
        </div>
      </section>

      {/* 4. Dark Split Artistry Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--aub)] text-white">
        <div className="relative min-h-[420px] lg:min-h-[560px] overflow-hidden">
          <img
            src="/images/hero-home.jpg"
            alt="Aura Bridal Artistry"
            className="w-full h-full object-cover object-right"
          />
        </div>
        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-16 sm:py-22">
          <div className="max-w-lg space-y-5">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> BRIDAL ARTISTRY
            </div>
            <SplitHeading
              as="h2"
              onDark
              lines={["Made for you.", "Made for the moment."]}
              className="display"
            />
            <p className="lead on-dark">
              Skin that looks like luminous silk under daylight and flash photography,
              weightless precision saree pleating, and heritage jasmine craftsmanship.
            </p>
            <div className="pt-3">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: "Bridal",
                      note: "Requesting a private bridal artistry consultation.",
                    })
                  }
                  className="btn btn-white"
                >
                  BOOK A BRIDAL CONSULTATION <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <ClosingCta
        eyebrow="YOUR DATE STARTS HERE"
        line1="Let's create"
        line2="your bridal plan."
        description="Reserve your consultation early to lock in preferred bridal directors and pre-bridal glow dates."
        primaryLabel="RESERVE BRIDAL CONSULTATION"
        primaryService="Bridal"
        secondaryLabel="EXPLORE LOCATIONS"
        secondaryHref="/locations"
      />
    </>
  );
}
