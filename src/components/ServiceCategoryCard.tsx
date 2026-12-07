"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryMeta } from "@/data/services";
import { TiltCard } from "./MotionPrimitives";
import { useAppModal } from "./AppContext";

interface ServiceCategoryCardProps {
  category: CategoryMeta;
  heightClass?: string;
  imagePositionClass?: string;
}

export function ServiceCategoryCard({
  category,
  heightClass = "min-h-[320px] sm:min-h-[345px]",
  imagePositionClass,
}: ServiceCategoryCardProps) {
  const { openBooking } = useAppModal();
  const archClass = category.arch === "top" ? "arch-top" : "arch-bottom";

  const defaultDesktopPos =
    category.slug === "bridal"
      ? "object-[center_18%]"
      : category.slug === "mens-grooming"
        ? "object-[68%_18%] md:object-center"
        : category.slug === "skin"
          ? "object-[62%_20%] md:object-center"
          : "object-center";

  const resolvedPos = imagePositionClass ?? defaultDesktopPos;

  return (
    <TiltCard
      className={`service-tile ${archClass} ${heightClass} flex flex-col justify-end ${
        category.arch === "bottom"
          ? "px-5 pt-6 pb-8 sm:px-8 sm:pt-7 sm:pb-10"
          : "p-5 sm:p-7"
      }`}
    >
      {category.mobileImage ? (
        <>
          <img
            src={category.mobileImage}
            alt={category.title}
            className="md:hidden absolute inset-0 w-full h-full object-cover object-top"
          />
          <img
            src={category.image}
            alt={category.title}
            className={`hidden md:block absolute inset-0 w-full h-full object-cover ${resolvedPos}`}
          />
        </>
      ) : (
        <img
          src={category.image}
          alt={category.title}
          className={`absolute inset-0 w-full h-full object-cover ${resolvedPos}`}
        />
      )}

      <div className="visual-card-scrim" />

      <div className="relative z-10 space-y-2.5">
        <div className="eyebrow on-dark">
          <span className="eyebrow-spark">✦</span> {category.eyebrow}
        </div>
        <h3
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(26px, 2.5vw, 35px)",
            lineHeight: 1.06,
            fontWeight: 400,
          }}
          className="text-white"
        >
          {category.title}
        </h3>
        <p className="text-[13px] text-white/85 max-w-md leading-relaxed line-clamp-2">
          {category.summary}
        </p>

        {/* Zero horizontal scrollbar, zero right-edge clipping even at 375px */}
        <div className="flex flex-wrap items-center gap-2 pt-1.5">
          <Link href={`/${category.slug}`} className="pill-btn pill-btn-white shrink-0">
            <span>SEE SERVICES &amp; PRICES</span>
            <span className="pill-arrow">
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => openBooking({ service: category.title })}
            className="pill-btn pill-btn-glass shrink-0"
          >
            QUICK BOOK
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
