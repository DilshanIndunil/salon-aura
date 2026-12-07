"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog";
import { BrandWatermark } from "@/components/BrandLogo";
import { Reveal, SplitHeading, TiltCard } from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

const CATEGORIES_FILTER = [
  "ALL",
  "HAIR CARE",
  "BRIDAL",
  "SKIN",
  "HAIR TRENDS",
  "MEN'S GROOMING",
  "BODY & WAXING",
];

export default function BlogArchivePage() {
  const [selectedCat, setSelectedCat] = useState("ALL");

  const articles =
    selectedCat === "ALL"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCat);

  return (
    <>
      {/* 1. Soft Cream-to-Lavender Editorial Header (No dark photo hero — exact editorial match) */}
      <section className="lavender-wash py-20 sm:py-26 border-b border-[var(--line)]">
        <BrandWatermark className="absolute -right-24 -top-24 w-[430px] h-[430px]" />
        <div className="wrap relative z-10">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> THE GLOW EDIT · EDITORIAL JOURNAL
            </div>
            <SplitHeading
              as="h1"
              immediate
              lines={["Notes on beauty,", "ritual & craft."]}
              className="display mt-4"
            />
            <p className="lead mt-5">
              Honest guides from Aura&apos;s senior hair stylists, bridal directors, and
              skin therapists — tailored for Sri Lankan hair, skin, and seasons.
            </p>

            <div className="flex flex-wrap gap-2 mt-9">
              {CATEGORIES_FILTER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                    selectedCat === cat
                      ? "bg-[var(--aub)] text-white border-[var(--aub)]"
                      : "bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--aub)] hover:text-[var(--aub)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Column Editorial Article Grid */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delayMs={(idx % 3) * 80}>
              <article className="journal-card group flex flex-col h-full border border-[var(--line)] bg-white">
                <Link href={`/blog/${article.slug}`} className="block">
                  <TiltCard className="rounded-t-[18px] rounded-b-none aspect-[16/10] bg-[#1a1019]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </TiltCard>
                </Link>

                <div className="p-7 flex flex-col justify-between flex-1 gap-5">
                  <div className="space-y-3">
                    <div className="eyebrow">
                      <span className="eyebrow-spark">✦</span> {article.category} ·{" "}
                      {article.date}
                    </div>
                    <h2
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "26px",
                        lineHeight: 1.18,
                        fontWeight: 400,
                      }}
                      className="text-[var(--ink)] group-hover:text-[var(--aub)] transition-colors"
                    >
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${article.slug}`}
                    className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)] inline-flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    READ MORE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Closing Dual-CTA Band */}
      <ClosingCta
        eyebrow="READY TO TRY IT IN PERSON?"
        line1="From the journal"
        line2="to your next appointment."
        primaryLabel="BOOK AN APPOINTMENT"
        secondaryLabel="FIND YOUR SALON"
        secondaryHref="/locations"
      />
    </>
  );
}
