"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useAppModal } from "@/components/AppContext";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  ParallaxImage,
  Reveal,
  SplitHeading,
  WipeReveal,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

const PILLARS = [
  {
    num: "01",
    title: "Groom Sri Lanka",
    body: "Bringing world-class salon architecture, clinical hygiene, and published price transparency to neighbourhoods right across the island.",
  },
  {
    num: "02",
    title: "Empower talent",
    body: "Creating structured, dignified creative careers for Sri Lankan hair stylists, aestheticians, bridal artists, and women entrepreneurs.",
  },
  {
    num: "03",
    title: "Complete care",
    body: "Uniting hair, skin, nails, body rituals, men's grooming, and bridal under one calm roof so every guest leaves feeling genuinely restored.",
  },
];

export default function OurStoryPage() {
  const { openFilm } = useAppModal();

  return (
    <>
      {/* 1. Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/hero-services.jpg"
          alt="Aura Salon Sanctuary Interior"
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> CREATING A BEAUTIFUL COMMUNITY
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["Two generations.", "One vision."]}
            />
            <p className="lead on-dark">
              What began as a heartfelt belief in warmer, more transparent salon care has
              grown into 18 sanctuaries shaping modern beauty across Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 50/50 Founders Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--warm)]">
        <WipeReveal className="relative min-h-[440px] lg:min-h-[640px] overflow-hidden">
          <img
            src="/images/founders-story.jpg"
            alt="Aura Salon Founders"
            className="w-full h-full object-cover object-top"
          />
        </WipeReveal>

        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-18 sm:py-24">
          <div className="max-w-xl space-y-6">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> OUR HERITAGE
            </div>
            <SplitHeading
              as="h2"
              lines={["A legacy built", "on human warmth."]}
              className="display"
            />
            <blockquote
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(22px, 2.3vw, 28px)",
                lineHeight: 1.32,
              }}
              className="border-l-2 border-[var(--aub)] pl-6 py-1 text-[var(--ink)] italic"
            >
              &ldquo;When a guest walks out taller, calmer, and unmistakably themselves —
              that quiet confidence is the real craft.&rdquo;
            </blockquote>
            <p className="lead">
              Across every Salon Aura studio in Kurunegala, we pair timeless Sri Lankan
              hospitality with modern global hair and skin science. Every stylist trains
              through Salon AURA Academy standards, every tool follows strict sanitisation,
              and every service carries an honest published price before we begin.
            </p>
            <div className="pt-2">
              <Link href="/academy" className="btn btn-aub">
                EXPLORE SALON AURA ACADEMY <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inline Corporate Film Section */}
      <section className="py-20 sm:py-26 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> INSIDE AURA
              </div>
              <SplitHeading
                as="h2"
                lines={["Step inside", "our sanctuaries."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Watch our four-chapter brand film highlighting the artistry, architecture, and
              people powering Aura across Sri Lanka.
            </p>
          </div>

          <Reveal>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] max-h-[560px] w-full bg-[#171017] group">
              <img
                src="/images/hero-home.jpg"
                alt="Inside Aura Salon Corporate Film"
                className="w-full h-full object-cover object-right sm:object-center transition-transform duration-1000 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(23,16,23,0.32), rgba(23,16,23,0.72))",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6">
                <button
                  type="button"
                  onClick={openFilm}
                  className="inline-flex items-center gap-2.5 sm:gap-3.5 bg-white hover:bg-[var(--lav)] text-[var(--ink)] hover:text-[var(--aub)] px-4 py-2.5 sm:px-7 sm:py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[var(--aub)] text-white flex items-center justify-center shrink-0">
                    <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white ml-0.5" />
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase whitespace-nowrap">
                    Play the Aura film
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. 3 Brand Pillars Grid */}
      <section className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -bottom-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> WHAT AURA STANDS FOR
            </div>
            <SplitHeading
              as="h2"
              lines={["Three pillars behind", "every single visit."]}
              className="display mt-3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--line)] bg-white/85">
            {PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.num}
                delayMs={idx * 90}
                className="editorial-card border-r border-b border-[var(--line)] p-8 sm:p-10 space-y-4 bg-white"
              >
                <span
                  style={{ fontFamily: "var(--serif)", fontSize: "48px", lineHeight: 0.9 }}
                  className="text-[var(--aub)] block"
                >
                  {pillar.num}
                </span>
                <h3
                  style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.12 }}
                  className="text-[var(--ink)]"
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{pillar.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <ClosingCta
        eyebrow="BE PART OF THE COMMUNITY"
        line1="Look good."
        line2="Feel good."
        description="Experience the warmth of Aura across any of our 18 salons — open 7 days a week."
        primaryLabel="VISIT AURA"
        secondaryLabel="FIND YOUR SALON"
        secondaryHref="/locations"
      />
    </>
  );
}
