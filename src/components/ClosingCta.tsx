"use client";

import React from "react";
import Link from "next/link";
import { BrandWatermark } from "./BrandLogo";
import { MagneticWrap, Reveal, SplitHeading } from "./MotionPrimitives";
import { useAppModal } from "./AppContext";

interface ClosingCtaProps {
  eyebrow?: string;
  line1?: string;
  line2?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  primaryService?: string;
  primaryBranch?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ClosingCta({
  eyebrow = "YOUR NEXT LOOK STARTS HERE",
  line1 = "Ready to feel like",
  line2 = "yourself again?",
  description,
  primaryLabel = "BOOK APPOINTMENT",
  primaryHref,
  primaryService,
  primaryBranch,
  secondaryLabel = "FIND A SALON",
  secondaryHref = "/locations",
}: ClosingCtaProps) {
  const { openBooking } = useAppModal();

  return (
    <section className="closing-cta-band py-22 sm:py-26">
      <BrandWatermark
        tone="dark"
        className="absolute -left-24 -bottom-28 w-[420px] h-[420px] opacity-80"
      />
      <div className="wrap relative z-10 text-center flex flex-col items-center">
        <Reveal>
          <div className="eyebrow on-dark justify-center">
            <span className="eyebrow-spark">✦</span> {eyebrow}
          </div>
        </Reveal>

        <SplitHeading
          as="h2"
          lines={[line1, line2]}
          onDark
          className="display mt-4 max-w-3xl"
        />

        {description && (
          <Reveal delayMs={120}>
            <p className="lead on-dark mt-5 text-center mx-auto">{description}</p>
          </Reveal>
        )}

        <Reveal delayMs={180}>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
            <MagneticWrap>
              {primaryHref ? (
                <Link href={primaryHref} className="btn btn-white">
                  {primaryLabel}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openBooking({ service: primaryService, branch: primaryBranch })
                  }
                  className="btn btn-white"
                >
                  {primaryLabel}
                </button>
              )}
            </MagneticWrap>
            {secondaryLabel && secondaryHref && (
              <MagneticWrap>
                <Link href={secondaryHref} className="btn btn-outline-light">
                  {secondaryLabel}
                </Link>
              </MagneticWrap>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
