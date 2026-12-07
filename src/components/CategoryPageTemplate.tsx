"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CategoryMeta, ServiceItem } from "@/data/services";
import { useAppModal } from "./AppContext";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  WipeReveal,
} from "./MotionPrimitives";
import { BrandWatermark } from "./BrandLogo";
import { PriceDirectory } from "./PriceDirectory";
import { ClosingCta } from "./ClosingCta";

interface CategoryPageTemplateProps {
  meta: CategoryMeta;
  items: ServiceItem[];
}

export function CategoryPageTemplate({
  meta,
  items,
}: CategoryPageTemplateProps) {
  const { openBooking } = useAppModal();
  const [goalQuery, setGoalQuery] = useState("");

  const handleGoalClick = (goal: string) => {
    const keywordMap: Record<string, string> = {
      "A SHARPER CUT": "cut",
      "SMOOTHER HAIR": "botox",
      "FRESH COLOUR": "colour",
      "FRIZZ CARE": "keratin",
      "SCALP CARE": "scalp",
      "EVENT STYLING": "styling",
      "INSTANT GLOW": "glow",
      "DEEP HYDRATION": "hydra",
      "SKIN LIGHTENING": "de-tan",
      THREADING: "threading",
      "EYE CARE": "eye",
      "EVENT PREP": "bridal",
      "CLASSIC MANICURE": "manicure",
      "SPA PEDICURE": "pedicure",
      "GEL COLOUR": "gel",
      EXTENSIONS: "extension",
      "ACRYLIC NAILS": "acrylic",
      "NAIL ART": "art",
      RELAXATION: "relaxation",
      "BODY POLISH": "polish",
      "FOOT SPA": "foot",
      EXFOLIATION: "polish",
      "BACK CARE": "back",
      "HANDS & FEET": "foot",
      "FACE WAXING": "face",
      ARMS: "arms",
      LEGS: "legs",
      UNDERARMS: "underarms",
      "FULL BODY": "full body",
      "MEN'S WAXING": "men",
      HAIRCUT: "cut",
      "BEARD CARE": "beard",
      "GREY COVERAGE": "grey",
      FACIAL: "facial",
      WAXING: "wax",
      "HAIR TREATMENTS": "keratin",
    };

    setGoalQuery(keywordMap[goal] ?? "");
    const target = document.getElementById("category-prices");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Inner Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src={meta.image}
          mobileSrc={meta.mobileImage}
          mobileClassName="object-top"
          className={
            meta.slug === "mens-grooming"
              ? "!object-[72%_18%] md:!object-center"
              : meta.slug === "skin"
                ? "!object-[62%_18%] md:!object-center"
                : meta.slug === "hair"
                  ? "!object-[60%_18%] md:!object-center"
                  : ""
          }
          alt={meta.title}
          factor={0.035}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> {meta.eyebrow}
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={[meta.heroLine1, meta.heroLine2]}
            />
            <p className="lead on-dark">{meta.heroDescription}</p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking({ service: meta.title })}
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK {meta.shortTitle.toUpperCase()}{" "}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <a href="#category-prices" className="btn btn-outline-light w-full sm:w-auto">
                SEE PRICES <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Goal-Driven Discovery Split */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> FIND YOUR SERVICE
              </div>
            </Reveal>
            <SplitHeading
              as="h2"
              lines={["Start with the result", "you want."]}
              className="display"
            />
            <Reveal delayMs={100}>
              <p className="lead">
                Tap a beauty goal below to jump straight to matching treatments and
                transparent starting prices — or let your Aura stylist guide you in person.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
              {meta.goals.map((goal, idx) => (
                <Reveal key={goal} delayMs={idx * 65} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleGoalClick(goal)}
                    className="goal-chip w-full h-full flex flex-col justify-between text-left border border-[var(--line)] px-4 py-4 group cursor-pointer"
                  >
                    <span className="block text-[9.5px] font-semibold tracking-[0.18em] text-[var(--purple)] mb-1.5">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.13em] uppercase text-[var(--ink)] group-hover:text-[var(--aub)] flex items-center justify-between gap-2 w-full">
                      {goal}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <WipeReveal>
              <div className="visual-card arch-top-soft aspect-[4/5] shadow-xl">
                <img src={meta.featureImage} alt={`${meta.title} feature`} />
                <div className="visual-card-scrim" />
                <div className="absolute bottom-7 left-7 right-7 z-10">
                  <div className="eyebrow on-dark">
                    <span className="eyebrow-spark">✦</span> PUBLISHED MENU
                  </div>
                  <p
                    style={{ fontFamily: "var(--serif)", fontSize: "28px", lineHeight: 1.12 }}
                    className="text-white mt-2"
                  >
                    {items.length} curated {meta.title.toLowerCase()} treatments.
                  </p>
                </div>
              </div>
            </WipeReveal>
          </div>
        </div>
      </section>

      {/* 3. Category-Filtered Live Price Browser */}
      <section id="category-prices" className="lavender-wash py-20 sm:py-24">
        <BrandWatermark className="absolute -right-24 -top-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> PUBLISHED PRICING
              </div>
              <SplitHeading
                as="h2"
                lines={[`${meta.title} services`, "& starting prices."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Filter by treatment family or search directly. Every price is published upfront
              across our Salon Aura Kurunegala studios.
            </p>
          </div>

          <PriceDirectory
            items={items}
            mode="category"
            externalQuery={goalQuery}
            onQueryChange={setGoalQuery}
            defaultLimit={24}
          />
        </div>
      </section>

      {/* 4. Closing Conversion Band */}
      <ClosingCta
        eyebrow={`BOOK ${meta.eyebrow}`}
        line1="Not sure which treatment"
        line2="fits you best?"
        description={`Book ${
          meta.slug === "nails"
            ? "a nail care"
            : `a ${meta.title.toLowerCase()}`
        } slot and our senior specialists will tailor the exact formula, finish, and care plan for you.`}
        primaryLabel={`BOOK ${meta.shortTitle.toUpperCase()} APPOINTMENT`}
        primaryService={meta.title}
        secondaryLabel="EXPLORE ALL SERVICES"
        secondaryHref="/services"
      />
    </>
  );
}
