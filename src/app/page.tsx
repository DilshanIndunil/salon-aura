"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { MARQUEE_TERMS, VISION_STATS } from "@/data/brand";
import { CATEGORIES, POPULAR_SERVICES, formatLKR } from "@/data/services";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  CountUpNumber,
  HeroScrollStage,
  ImmersiveVisionStage,
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  TiltCard,
  WipeReveal,
} from "@/components/MotionPrimitives";
import { ServiceCategoryCard } from "@/components/ServiceCategoryCard";
import { ClosingCta } from "@/components/ClosingCta";

const FRANCHISE_PATHS = [
  {
    num: "01",
    title: "I own a property",
    body: "Have a high-visibility commercial space in a thriving suburb? Partner with Aura's expansion team to turn it into a landmark salon.",
    cta: "OFFER A PROPERTY",
    route: "property",
  },
  {
    num: "02",
    title: "I want a franchise",
    body: "Step into Sri Lanka's fastest-growing beauty category backed by our proven design language, training academy, and operations playbooks.",
    cta: "EXPLORE FRANCHISING",
    route: "franchise",
  },
  {
    num: "03",
    title: "I have both",
    body: "Pair your prime location with full Aura franchise ownership for accelerated setup, launch marketing, and ongoing brand support.",
    cta: "START THE CONVERSATION",
    route: "both",
  },
];

export default function HomePage() {
  const { openBooking, openFilm } = useAppModal();

  const hairCat = CATEGORIES.find((c) => c.slug === "hair")!;
  const skinCat = CATEGORIES.find((c) => c.slug === "skin")!;
  const nailsCat = CATEGORIES.find((c) => c.slug === "nails")!;
  const bodyCat = CATEGORIES.find((c) => c.slug === "body")!;
  const mensCat = CATEGORIES.find((c) => c.slug === "mens-grooming")!;
  const bridalCat = CATEGORIES.find((c) => c.slug === "bridal")!;

  return (
    <>
      {/* =========================================================
          1. FULL-VIEWPORT EDITORIAL HERO (KEN BURNS + FLOATING ORBITAL RING + --hp SCROLL-OUT)
         ========================================================= */}
      <HeroScrollStage>
        <ParallaxImage
          src="/images/hero-home.jpg"
          mobileSrc="/images/hero-home-mobile.jpg"
          mobileClassName="object-top"
          alt="Aura Salon luxury beauty and grooming editorial"
          factor={0.035}
          kenBurns="home"
        />
        <div className="hero-scrim" />

        <div className="wrap hero-copy-wrap">
          <div className="hero-copy">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> HAIR · SKIN · NAILS · BODY · BRIDAL
            </div>

            <SplitHeading
              as="h1"
              immediate
              onDark
              accentLineIndex={2}
              lines={["One place.", "Every service.", "All of you."]}
            />

            <p className="lead on-dark">
              Kurunegala&apos;s premier unisex salon, bridal sanctuary &amp; academy —
              published prices and senior stylists at Negombo Road &amp; Puttalam Road.
            </p>

            <div className="hero-actions flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK AN APPOINTMENT <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <MagneticWrap className="w-full sm:w-auto">
                <Link href="/services" className="btn btn-outline-light w-full sm:w-auto">
                  EXPLORE SERVICES
                </Link>
              </MagneticWrap>
            </div>
          </div>
        </div>

        <a href="#beauty-mood" className="scroll-cue" aria-label="Scroll to discover">
          <span>SCROLL TO DISCOVER ↓</span>
          <span className="scroll-cue-line" />
        </a>
      </HeroScrollStage>

      {/* =========================================================
          2. INFINITE SERVICE MARQUEE TICKER
         ========================================================= */}
      <div className="marquee-band" aria-label="Featured salon services">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {MARQUEE_TERMS.map((term, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span className={`marquee-item ${term.italic ? "italic" : ""}`}>
                    {term.label}
                  </span>
                  <span className="marquee-sep">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          3. BEAUTY MOOD CATEGORY BENTO GRID
         ========================================================= */}
      <section id="beauty-mood" className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> WHAT ARE WE DOING TODAY?
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["Choose your", "beauty mood."]}
                className="display mt-3"
              />
            </div>
            <Reveal delayMs={120}>
              <p className="lead lg:max-w-md">
                Every treatment begins with clarity. Explore our six signature worlds with
                full published prices before you step through our doors.
              </p>
            </Reveal>
          </div>

          <div className="space-y-5">
            {/* Row 1: 2-col on tablet (768px), 60/40 on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              <Reveal className="lg:col-span-7">
                <ServiceCategoryCard
                  category={hairCat}
                  heightClass="min-h-[325px] sm:min-h-[360px]"
                />
              </Reveal>
              <Reveal delayMs={90} className="lg:col-span-5">
                <ServiceCategoryCard
                  category={skinCat}
                  heightClass="min-h-[325px] sm:min-h-[360px]"
                />
              </Reveal>
            </div>

            {/* Row 2: 2-col on tablet, 3 equal columns on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <Reveal>
                <ServiceCategoryCard
                  category={nailsCat}
                  heightClass="min-h-[320px] sm:min-h-[340px]"
                />
              </Reveal>
              <Reveal delayMs={90}>
                <ServiceCategoryCard
                  category={bodyCat}
                  heightClass="min-h-[320px] sm:min-h-[340px]"
                />
              </Reveal>
              <Reveal delayMs={160}>
                <ServiceCategoryCard
                  category={mensCat}
                  heightClass="min-h-[320px] sm:min-h-[340px]"
                />
              </Reveal>
            </div>

            {/* Row 3: Full-width Bridal banner */}
            <Reveal delayMs={80}>
              <ServiceCategoryCard
                category={bridalCat}
                heightClass="min-h-[330px] sm:min-h-[365px]"
                imagePositionClass="object-[center_16%]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. THE AURA BEAUTY EDIT COLLAGE (DEEP AUBERGINE)
         ========================================================= */}
      <section className="aubergine-band py-20 sm:py-24">
        <BrandWatermark
          tone="dark"
          className="absolute -right-28 -top-24 w-[460px] h-[460px]"
        />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <div className="eyebrow on-dark">
                  <span className="eyebrow-spark">✦</span> THE AURA BEAUTY EDIT
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                onDark
                lines={["Every detail.", "Styled around you."]}
                className="display mt-3"
              />
            </div>
            <Reveal delayMs={120}>
              <p className="lead on-dark lg:max-w-md">
                From luminous glass-skin rituals and effortless blowout movement to
                candlelit spa calm — build a single visit that does it all.
              </p>
            </Reveal>
          </div>

          {/* Asymmetric 4-Photo Editorial Bento Grid (with Wipe Curtain + 3D Tilt) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Tall left semicircular top-arched card */}
            <WipeReveal className="lg:col-span-5">
              <TiltCard className="mosaic-card rounded-t-[260px] rounded-b-[10px] h-full min-h-[430px] lg:min-h-[540px] flex flex-col justify-end p-7">
                <img
                  src="/images/blog-glass-skin.jpg"
                  alt="The glow edit skin and nails"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="visual-card-scrim" />
                <div className="relative z-10">
                  <span className="inline-block text-[9.5px] font-semibold tracking-[0.2em] uppercase bg-white/15 backdrop-blur-md px-3 py-1 text-[var(--orchid)] mb-2.5">
                    SKIN + NAILS
                  </span>
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "34px", lineHeight: 1.05 }}
                    className="text-white"
                  >
                    The glow edit.
                  </h3>
                  <p className="text-xs text-white/80 mt-1.5 max-w-xs">
                    Korean hydro-infusion facials paired with sheer rose gel polish.
                  </p>
                </div>
              </TiltCard>
            </WipeReveal>

            {/* Right column: sharp 0px corners matching naturals.lk */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <WipeReveal>
                <TiltCard className="mosaic-card rounded-none min-h-[260px] flex flex-col justify-end p-7">
                  <img
                    src="/images/offer-hair-colour.jpg"
                    alt="Movement shine hair colour"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                  <div className="visual-card-scrim" />
                  <span className="absolute top-5 right-5 z-10 text-[9.5px] font-semibold tracking-[0.18em] uppercase bg-white text-[var(--ink)] px-3 py-1.5">
                    HAIR
                  </span>
                  <div className="relative z-10">
                    <h3
                      style={{ fontFamily: "var(--serif)", fontSize: "32px", lineHeight: 1.05 }}
                      className="text-white"
                    >
                      Movement. Shine. You.
                    </h3>
                  </div>
                </TiltCard>
              </WipeReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                <WipeReveal>
                  <TiltCard className="mosaic-card rounded-none min-h-[260px] h-full flex flex-col justify-end p-6">
                    <img
                      src="/images/service-body.jpg"
                      alt="Your reset body ritual"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="visual-card-scrim" />
                    <div className="relative z-10">
                      <h3
                        style={{ fontFamily: "var(--serif)", fontSize: "26px", lineHeight: 1.1 }}
                        className="text-white"
                      >
                        Your reset.
                      </h3>
                      <p className="text-xs text-white/75 mt-1">
                        Candlelit body polishing &amp; aromatic release.
                      </p>
                    </div>
                  </TiltCard>
                </WipeReveal>

                <WipeReveal>
                  <TiltCard className="mosaic-card rounded-none min-h-[260px] h-full flex flex-col justify-end p-6">
                    <img
                      src="/images/service-nails.jpg"
                      alt="All the finishing touches"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="visual-card-scrim" />
                    <div className="relative z-10">
                      <h3
                        style={{ fontFamily: "var(--serif)", fontSize: "26px", lineHeight: 1.1 }}
                        className="text-white"
                      >
                        All the finishing touches.
                      </h3>
                      <p className="text-xs text-white/75 mt-1">
                        Brows, lashes, gel artistry &amp; gloss.
                      </p>
                    </div>
                  </TiltCard>
                </WipeReveal>
              </div>
            </div>
          </div>

          {/* Sleek Single-Row Frosted CTA Strip */}
          <Reveal delayMs={140}>
            <div className="mt-6 border border-white/22 bg-white/6 backdrop-blur-sm px-6 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <h3
                style={{ fontFamily: "var(--serif)", fontSize: "26px", lineHeight: 1.1 }}
                className="text-white shrink-0"
              >
                Not sure what to choose?
              </h3>
              <p className="text-sm text-white/80 lg:max-w-md">
                Tell us the look or occasion — our concierge matches your visit and budget.
              </p>
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({ note: "Please help me build a custom salon appointment." })
                  }
                  className="pill-btn pill-btn-white shrink-0"
                >
                  <span>BUILD MY APPOINTMENT</span>
                  <span className="pill-arrow">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>
              </MagneticWrap>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          5. POPULAR PUBLISHED PRICES SNAPSHOT (LAVENDER WASH)
         ========================================================= */}
      <section className="lavender-wash py-20 sm:py-24">
        <BrandWatermark className="absolute -right-24 -bottom-24 w-[430px] h-[430px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> POPULAR PUBLISHED PRICES
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["Know before", "you book."]}
                className="display mt-3"
              />
            </div>
            <Reveal delayMs={120} className="space-y-3 lg:max-w-md">
              <p className="lead">
                A quick snapshot of popular Aura services. The complete searchable menu is
                on the Services page.
              </p>
              <Link
                href="/services#prices"
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)] hover:text-[var(--purple)] transition-colors"
              >
                SEARCH ALL PRICES <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="hairline-grid">
            {POPULAR_SERVICES.slice(0, 6).map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 55}>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: item.categoryLabel,
                      note: `${item.name} (from ${formatLKR(item.price)})`,
                    })
                  }
                  className="hairline-cell w-full h-full text-left group cursor-pointer !py-5 !px-6"
                >
                  <div className="flex items-start justify-between gap-4 w-full">
                    <div className="space-y-1.5">
                      <div className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                        {item.categoryLabel}
                      </div>
                      <h3
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "22px",
                          lineHeight: 1.18,
                          fontWeight: 400,
                        }}
                        className="text-[var(--ink)] group-hover:text-[var(--aub)] transition-colors"
                      >
                        {item.name}
                      </h3>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block text-[9px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                        FROM
                      </span>
                      <span className="text-sm font-semibold text-[var(--aub)] whitespace-nowrap">
                        {formatLKR(item.price)}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. DUAL SPOTLIGHT SHOWCASE (DEEP AUBERGINE — 1.1fr / 0.9fr)
         ========================================================= */}
      <section className="aubergine-band py-20 sm:py-24">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <Reveal>
            <TiltCard className="rounded-t-[170px] rounded-b-[6px] min-h-[430px] flex flex-col justify-end p-8 sm:p-10">
              <img
                src="/images/hair-botox.jpg"
                alt="Hair Botox from LKR 9,300"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="visual-card-scrim" />
              <div className="relative z-10 space-y-3">
                <div className="eyebrow on-dark">
                  <span className="eyebrow-spark">✦</span> TREATMENT SPOTLIGHT
                </div>
                <h3
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(26px, 2.5vw, 35px)",
                    lineHeight: 1.06,
                  }}
                  className="text-white"
                >
                  Hair Botox from LKR 9,300
                </h3>
                <Link
                  href="/offers"
                  className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[var(--orchid)] hover:text-white transition-colors pt-1"
                >
                  VIEW OFFER &amp; PRICES <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delayMs={120}>
            <TiltCard className="rounded-t-[140px] sm:rounded-t-[170px] rounded-b-[6px] min-h-[410px] sm:min-h-[430px] flex flex-col justify-end p-7 sm:p-10">
              <img
                src="/images/service-bridal-mobile.jpg"
                alt="Aura Bridal Journey"
                className="md:hidden absolute inset-0 w-full h-full object-cover object-top"
              />
              <img
                src="/images/service-bridal.jpg"
                alt="Aura Bridal Journey"
                className="hidden md:block absolute inset-0 w-full h-full object-cover object-[center_18%]"
              />
              <div className="visual-card-scrim" />
              <div className="relative z-10 space-y-3">
                <div className="eyebrow on-dark">
                  <span className="eyebrow-spark">✦</span> AURA BRIDAL
                </div>
                <h3
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(26px, 2.5vw, 35px)",
                    lineHeight: 1.06,
                  }}
                  className="text-white"
                >
                  From first glow to final vow.
                </h3>
                <Link
                  href="/bridal"
                  className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[var(--orchid)] hover:text-white transition-colors pt-1"
                >
                  BEGIN YOUR BRIDAL JOURNEY <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          7. FOUNDERS / LEGACY SPLIT SECTION (50/50 + WIPE CURTAIN)
         ========================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--warm)]">
        <WipeReveal className="relative min-h-[440px] lg:min-h-[620px] overflow-hidden">
          <img
            src="/images/founders-story.jpg"
            alt="Aura Salon Founders"
            className="w-full h-full object-cover object-top"
          />
        </WipeReveal>

        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-18 sm:py-24">
          <div className="max-w-xl space-y-6">
            <Reveal>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> CREATING A BEAUTIFUL COMMUNITY
              </div>
            </Reveal>

            <SplitHeading
              as="h2"
              lines={["A legacy with", "a bold vision."]}
              className="display"
            />

            <Reveal delayMs={100}>
              <blockquote
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(23px, 2.4vw, 30px)",
                  lineHeight: 1.3,
                }}
                className="border-l-2 border-[var(--aub)] pl-6 py-1 text-[var(--ink)] italic"
              >
                &ldquo;Luxury salon care shouldn&apos;t feel distant or unpredictable — it
                should feel warm, transparent, and unmistakably yours.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delayMs={160}>
              <p className="lead">
                Rooted in Kurunegala with our flagship studio &amp; beauty academy on
                Negombo Road and Salon AURA+ on Puttalam Road, we unite warm Wayamba
                hospitality with modern bridal, hair, and skin artistry.
              </p>
            </Reveal>

            <Reveal delayMs={210}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticWrap>
                  <Link href="/our-story" className="btn btn-aub">
                    READ OUR STORY <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </MagneticWrap>
                <Link href="/academy" className="btn btn-outline">
                  SALON AURA ACADEMY <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button type="button" onClick={openFilm} className="btn btn-outline">
                  <Play className="w-3.5 h-3.5 fill-current" /> WATCH OUR CORPORATE VIDEO
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. IMMERSIVE PINNED EDITORIAL VISION STAGE (210vh + 4 LIVE --ip TRANSFORMS)
         ========================================================= */}
      <ImmersiveVisionStage>
        <div className="immersive-sticky">
          <img
            src="/images/service-bridal-mobile.jpg"
            alt="Groom Sri Lanka Vision"
            className="immersive-bg md:hidden !object-top"
          />
          <img
            src="/images/service-bridal.jpg"
            alt="Groom Sri Lanka Vision"
            className="immersive-bg hidden md:block"
          />

          <div className="wrap immersive-copy text-center py-24 flex flex-col items-center">
            <div className="eyebrow on-dark justify-center">
              <span className="eyebrow-spark">✦</span> OUR VISION
            </div>

            <SplitHeading
              as="h2"
              onDark
              accentLineIndex={-1}
              lines={["Groom Kurunegala."]}
              className="vision-display mt-4 text-white"
            />

            <p className="lead on-dark mt-6 text-center mx-auto max-w-2xl">
              Elevating everyday confidence across Kurunegala and Wayamba — uniting
              world-class hair, skin, nail, and bridal craft with genuine warmth.
            </p>

            <div className="grid grid-cols-3 gap-6 sm:gap-16 mt-12 w-full max-w-2xl">
              {VISION_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "clamp(48px, 6.2vw, 78px)",
                      lineHeight: 0.95,
                    }}
                    className="text-white"
                  >
                    <CountUpNumber target={stat.value} />
                  </div>
                  <div className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.18em] uppercase text-white/80 mt-3">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ImmersiveVisionStage>

      {/* =========================================================
          9. LOCATIONS CALLOUT BAND (WHITE)
         ========================================================= */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)] border-b border-[var(--line)]">
        <div className="wrap flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <Reveal>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> FIND YOUR AURA
              </div>
            </Reveal>
            <SplitHeading
              as="h2"
              lines={["Closer than", "you think."]}
              className="display mt-3"
            />
          </div>

          <Reveal delayMs={120} className="space-y-5 lg:max-w-md">
            <p className="lead">
              Visit Salon AURA &amp; Academy at 89A Negombo Road or Salon AURA+ at 507
              Puttalam Road, Kurunegala — call, WhatsApp, view the map, or get directions.
            </p>
            <MagneticWrap>
              <Link href="/locations" className="btn btn-aub">
                FIND A SALON <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </MagneticWrap>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          10. BUSINESS OPPORTUNITY / FRANCHISE PATHS (3 SEPARATE CARDS)
         ========================================================= */}
      <section className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -left-24 -top-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> BUSINESS OPPORTUNITY
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["There is more than", "one way to begin."]}
                className="display mt-3"
              />
            </div>
            <Reveal delayMs={120}>
              <p className="lead lg:max-w-md">
                Whether you hold a prime commercial space or dream of owning a flagship
                salon, our expansion team guides every blueprint from day one.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FRANCHISE_PATHS.map((path, idx) => (
              <Reveal
                key={path.num}
                delayMs={idx * 85}
                className="segment-card relative border border-[var(--line)] p-8 sm:p-9 flex flex-col justify-between gap-8 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, #ffffff 55%, #f8ebdd 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{ fontFamily: "var(--serif)", fontSize: "76px", lineHeight: 0.85 }}
                  className="absolute top-5 right-6 text-[var(--aub)]/10 select-none pointer-events-none z-10"
                >
                  {path.num}
                </span>

                <div className="relative z-10 space-y-4 pr-16">
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.12 }}
                    className="text-[var(--ink)]"
                  >
                    {path.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{path.body}</p>
                </div>

                <div className="relative z-10">
                  <Link
                    href={`/franchise?route=${path.route}#franchise-form`}
                    className="pill-btn pill-btn-outline"
                  >
                    <span>{path.cta}</span>
                    <span className="pill-arrow">
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          11. CLOSING CONVERSION BAND
         ========================================================= */}
      <ClosingCta />
    </>
  );
}
