"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ALL_SERVICES, CATEGORIES } from "@/data/services";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  WipeReveal,
} from "@/components/MotionPrimitives";
import { ServiceCategoryCard } from "@/components/ServiceCategoryCard";
import { PriceDirectory } from "@/components/PriceDirectory";
import { ClosingCta } from "@/components/ClosingCta";

export default function ServicesPage() {
  const { openBooking } = useAppModal();

  const bySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;

  return (
    <>
      {/* 1. Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/hero-services.jpg"
          alt="Aura Salon complete services"
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> COMPLETE BEAUTY &amp; GROOMING
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["What can Aura", "do for you?"]}
            />
            <p className="lead on-dark">
              Eight specialised worlds — from Hair Botox and Korean glass-skin facials to
              gel artistry, botanical waxing, men&apos;s grooming, and bespoke bridal.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK AN APPOINTMENT <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <a href="#prices" className="btn btn-outline-light w-full sm:w-auto">
                BROWSE ALL PRICES <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Balanced 12-Column 2 + 3 + 3 Service Category Bento Grid */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> EIGHT WORLDS OF CARE
              </div>
              <SplitHeading
                as="h2"
                lines={["Explore every", "service category."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Select a category for goal-based recommendations and full subcategory pricing,
              or quick-book straight into your nearest Aura branch.
            </p>
          </div>

          <div className="space-y-5">
            {/* Row 1: 2-col on tablet (768px), Hair (7) + Skin (5) on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              <Reveal className="lg:col-span-7">
                <ServiceCategoryCard
                  category={bySlug("hair")}
                  heightClass="min-h-[330px] sm:min-h-[360px]"
                />
              </Reveal>
              <Reveal delayMs={80} className="lg:col-span-5">
                <ServiceCategoryCard
                  category={bySlug("skin")}
                  heightClass="min-h-[330px] sm:min-h-[360px]"
                />
              </Reveal>
            </div>

            {/* Row 2: Nails (4) + Body (4) + Men's grooming (4) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <Reveal>
                <ServiceCategoryCard
                  category={bySlug("nails")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                />
              </Reveal>
              <Reveal delayMs={80}>
                <ServiceCategoryCard
                  category={bySlug("body")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                />
              </Reveal>
              <Reveal delayMs={150} className="md:col-span-2 lg:col-span-1">
                <ServiceCategoryCard
                  category={bySlug("mens-grooming")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                />
              </Reveal>
            </div>

            {/* Row 3: Bridal (4) + Kids (4) + Waxing (4) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <Reveal>
                <ServiceCategoryCard
                  category={bySlug("bridal")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                  imagePositionClass="object-[center_18%]"
                />
              </Reveal>
              <Reveal delayMs={80}>
                <ServiceCategoryCard
                  category={bySlug("kids")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                />
              </Reveal>
              <Reveal delayMs={150} className="md:col-span-2 lg:col-span-1">
                <ServiceCategoryCard
                  category={bySlug("waxing")}
                  heightClass="min-h-[325px] sm:min-h-[345px]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Complete Price Directory */}
      <section id="prices" className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -top-24 w-[430px] h-[430px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> COMPLETE PUBLISHED MENU
              </div>
              <SplitHeading
                as="h2"
                lines={["Transparent prices,", "zero guesswork."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Search any treatment or filter by department across {ALL_SERVICES.length}{" "}
              published services available across our Sri Lankan salons.
            </p>
          </div>

          <PriceDirectory items={ALL_SERVICES} mode="all" defaultLimit={24} />
        </div>
      </section>

      {/* 4. Men's Grooming Feature Split Band */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--aub)] text-white">
        <WipeReveal className="relative min-h-[400px] lg:min-h-[540px] overflow-hidden">
          <img
            src="/images/service-mens.jpg"
            alt="Aura for Him Men's Grooming"
            className="w-full h-full object-cover"
          />
        </WipeReveal>
        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-16 sm:py-22">
          <div className="max-w-lg space-y-5">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> AURA FOR HIM
            </div>
            <SplitHeading
              as="h2"
              onDark
              lines={["Grooming.", "Without the guesswork."]}
              className="display"
            />
            <p className="lead on-dark">
              Sharp executive fades, hot-towel beard sculpting, 10-minute natural grey
              blending, and charcoal detox facials in dedicated men&apos;s grooming suites.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-3">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking({ service: "Men's grooming" })}
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK MEN&apos;S GROOMING <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <Link href="/mens-grooming" className="btn btn-outline-light w-full sm:w-auto">
                VIEW MEN&apos;S MENU
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <ClosingCta
        eyebrow="NEED HELP CHOOSING?"
        line1="Tell us the result"
        line2="you want."
        description="Not sure whether Hair Botox or Keratin fits your hair best, or which facial suits your skin? Speak directly with an Aura specialist."
        primaryLabel="ASK AN AURA SPECIALIST"
        secondaryLabel="FIND YOUR NEAREST SALON"
        secondaryHref="/locations"
      />
    </>
  );
}
