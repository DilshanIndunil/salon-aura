"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import {
  SalonLocation,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
} from "@/data/locations";
import { CATEGORIES } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/brand";
import { useAppModal } from "./AppContext";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "./MotionPrimitives";
import { ServiceCategoryCard } from "./ServiceCategoryCard";
import { ClosingCta } from "./ClosingCta";

interface Props {
  location: SalonLocation;
  nearby: { location: SalonLocation; distanceKm: number }[];
}

export function LocationDetailClient({ location, nearby }: Props) {
  const { openBooking } = useAppModal();
  const branchWhatsapp = buildWhatsAppUrl(
    `Hello ${location.name}, I'd like to book an appointment.`
  );
  const sixCategories = CATEGORIES.filter((c) => c.featuredOnHome);

  return (
    <>
      {/* 1. Branch Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/hero-services.jpg"
          alt={location.name}
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-white/75 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ALL KURUNEGALA STUDIOS
          </Link>

          <div className="max-w-2xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> {location.area.toUpperCase()} SALON
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              accentLineIndex={1}
              lines={["Aura", `${location.name.replace(/^Aura\s+/i, "")}.`]}
            />
            <p className="lead on-dark">{location.address}</p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking({ branch: location.name })}
                  className="btn btn-white w-full sm:w-auto"
                >
                  BOOK AN APPOINTMENT <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
              <a
                href={branchWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4" /> WHATSAPP BRANCH
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Split VISIT US Section + Top-Arched Embedded Map */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> VISIT US
              </div>
            </Reveal>
            <SplitHeading
              as="h2"
              lines={["Salon details", "& directions."]}
              className="display"
            />

            <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
              <div className="py-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[var(--aub)] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                      Address
                    </span>
                    <span className="text-sm text-[var(--ink)]">{location.address}</span>
                  </div>
                </div>
                <a
                  href={getGoogleMapsDirectionsUrl(location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--aub)] hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  Directions <Navigation className="w-3 h-3" />
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[var(--aub)] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                      Phone
                    </span>
                    <a
                      href={`tel:${location.phoneTel}`}
                      className="text-sm font-medium text-[var(--ink)] hover:text-[var(--aub)]"
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${location.phoneTel}`}
                  className="min-h-[40px] inline-flex items-center text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--aub)] hover:underline"
                >
                  Call now
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[var(--whatsapp)] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                      WhatsApp Concierge
                    </span>
                    <span className="text-sm text-[var(--ink)]">Instant slot confirmation</span>
                  </div>
                </div>
                <a
                  href={branchWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--whatsapp)] hover:underline"
                >
                  Chat ↗
                </a>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[var(--aub)] shrink-0 mt-1" />
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                    Opening Hours
                  </span>
                  <span className="text-sm text-[var(--ink)]">{location.hours}</span>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                    Branch Highlights
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {location.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1 bg-[var(--lav)] text-[var(--aub)]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={location.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--muted)] hover:text-[var(--aub)] inline-flex items-center gap-1 shrink-0"
                >
                  Facebook <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={120}>
              <div className="arch-top-soft overflow-hidden border border-[var(--line)] shadow-xl bg-[var(--lav)]">
                <iframe
                  title={`${location.name} Google Map`}
                  src={getGoogleMapsEmbedUrl(location)}
                  loading="lazy"
                  className="w-full h-[300px] sm:h-[420px] lg:h-[460px] border-0"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services Available at This Salon */}
      <section className="lavender-wash py-20 sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> FULL MENU AT {location.area.toUpperCase()}
            </div>
            <SplitHeading
              as="h2"
              lines={["Services available", `at ${location.name}.`]}
              className="display mt-3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sixCategories.map((cat, idx) => (
              <Reveal key={cat.slug} delayMs={(idx % 3) * 80}>
                <ServiceCategoryCard category={cat} heightClass="min-h-[360px]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3 Nearest Neighboring Salons */}
      <section className="py-20 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> NEARBY SALONS
              </div>
              <SplitHeading
                as="h2"
                lines={["Closest Aura", "branches nearby."]}
                className="display mt-3"
              />
            </div>
            <Link
              href="/locations"
              className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--aub)] hover:underline"
            >
              VIEW ALL STUDIOS →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--line)]">
            {nearby.map(({ location: near, distanceKm }) => (
              <div
                key={near.slug}
                className="border-r border-b border-[var(--line)] p-7 flex flex-col justify-between gap-5 hover:bg-[var(--warm)] transition-colors"
              >
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--purple)]">
                    {distanceKm} KM AWAY
                  </span>
                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "26px" }}
                    className="text-[var(--ink)] mt-1"
                  >
                    {near.name}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-2">{near.address}</p>
                </div>

                <Link
                  href={`/locations/${near.slug}`}
                  className="text-[10.5px] font-semibold tracking-[0.15em] uppercase text-[var(--aub)] inline-flex items-center gap-1 hover:underline"
                >
                  VIEW SALON <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Branch-Specific Closing CTA */}
      <ClosingCta
        eyebrow={`VISIT ${location.name.toUpperCase()}`}
        line1={`Ready for your visit`}
        line2={`in ${location.area}?`}
        description={`Reserve your preferred stylist at ${location.name} or call ${location.phone} directly.`}
        primaryLabel="BOOK APPOINTMENT"
        primaryBranch={location.name}
        secondaryLabel={`CALL ${location.phone}`}
        secondaryHref={`tel:${location.phoneTel}`}
      />
    </>
  );
}
