"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  X,
} from "lucide-react";
import {
  SALON_LOCATIONS,
  SalonLocation,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  haversineKm,
} from "@/data/locations";
import { buildWhatsAppUrl } from "@/data/brand";
import { useAppModal } from "@/components/AppContext";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

interface BranchWithDistance {
  location: SalonLocation;
  distanceKm?: number;
}

export default function LocationsPage() {
  const { openBooking } = useAppModal();
  const [query, setQuery] = useState("");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [openMaps, setOpenMaps] = useState<Record<string, boolean>>({});

  const handleNearestMe = () => {
    if (!navigator.geolocation) {
      setGeoStatus("Location services are unavailable in this browser.");
      return;
    }
    setGeoStatus("Finding your closest Aura salons...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGeoStatus("Sorted by closest distance to you.");
      },
      () => {
        // Fallback to Kurunegala town center coordinates
        setUserCoords({ lat: 7.4863, lng: 80.3623 });
        setGeoStatus(
          "Location permission declined — showing distances from Kurunegala Town."
        );
      },
      { timeout: 6000 }
    );
  };

  const toggleMap = (slug: string) => {
    setOpenMaps((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const branches = useMemo<BranchWithDistance[]>(() => {
    const q = query.trim().toLowerCase();
    const list: BranchWithDistance[] = SALON_LOCATIONS.filter((loc) => {
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.area.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q)
      );
    }).map((location) => ({
      location,
      distanceKm: userCoords
        ? haversineKm(userCoords.lat, userCoords.lng, location.lat, location.lng)
        : undefined,
    }));

    if (userCoords) {
      list.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
    }
    return list;
  }, [query, userCoords]);

  return (
    <>
      {/* 1. Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/franchise-hero.jpg"
          alt="18 Aura Salons across Sri Lanka"
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> SALON AURA KURUNEGALA
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["Find your", "Salon Aura."]}
            />
            <p className="lead on-dark">
              Visit our flagship Salon AURA &amp; Academy on Negombo Road or Salon AURA+
              Studio on Puttalam Road — both in the heart of Kurunegala.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Locations Directory */}
      <section className="py-16 sm:py-22 bg-[var(--warm)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> SALON NEAR YOU
              </div>
              <SplitHeading
                as="h2"
                lines={["Where should", "we meet?"]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Search by road or tap Nearest to Me to calculate live distance to our
              Kurunegala studios — then call, WhatsApp, view the map, or book directly.
            </p>
          </div>

          {/* Interactive Toolbar */}
          <div className="bg-white border border-[var(--line)] p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[var(--muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search branch or suburb..."
                  aria-label="Search salon branch or suburb"
                  className="w-full border border-[var(--line)] pl-11 pr-9 py-3.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleNearestMe}
                className="btn btn-outline shrink-0"
              >
                <Compass className="w-4 h-4 text-[var(--aub)]" />
                NEAREST TO ME
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 sm:gap-4">
              <span
                aria-live="polite"
                className="text-xs font-semibold tracking-[0.15em] uppercase text-[var(--muted)]"
              >
                {branches.length} {branches.length === 1 ? "salon" : "salons"}
              </span>
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="btn btn-aub w-full sm:w-auto"
                >
                  BOOK APPOINTMENT <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrap>
            </div>
          </div>

          {geoStatus && (
            <div className="mb-6 px-4 py-3 bg-[var(--lav)] border border-[var(--line)] text-xs font-medium text-[var(--aub)] flex items-center justify-between">
              <span>✦ {geoStatus}</span>
              {userCoords && (
                <button
                  type="button"
                  onClick={() => {
                    setUserCoords(null);
                    setGeoStatus(null);
                  }}
                  className="underline cursor-pointer"
                >
                  Reset order
                </button>
              )}
            </div>
          )}

          {/* 2-Column Branch Card Grid (items-start prevents neighbor stretch when map opens) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-6">
            {branches.map(({ location, distanceKm }, idx) => {
              const mapVisible = !!openMaps[location.slug];
              return (
                <Reveal
                  key={location.slug}
                  delayMs={(idx % 4) * 50}
                  className="location-card bg-white border border-[var(--line)] p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--purple)]">
                          {location.area}
                          {distanceKm !== undefined ? ` · ${distanceKm} KM AWAY` : ""}
                        </span>
                        <h2
                          style={{
                            fontFamily: "var(--serif)",
                            fontSize: "29px",
                            lineHeight: 1.15,
                            fontWeight: 400,
                          }}
                          className="text-[var(--ink)] mt-1 hover:text-[var(--aub)] transition-colors"
                        >
                          <Link href={`/locations/${location.slug}`}>{location.name}</Link>
                        </h2>
                      </div>

                      <span
                        className={`text-[9.5px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 border shrink-0 ${
                          location.status === "open"
                            ? "border-[var(--line)] bg-[var(--lav)] text-[var(--aub)]"
                            : "border-[var(--champ)] bg-[var(--warm)] text-[#876536]"
                        }`}
                      >
                        {location.status === "open" ? "Open Daily" : "Opening Soon"}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[var(--aub)] shrink-0 mt-0.5" />
                        <span>{location.address}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[var(--aub)] shrink-0" />
                        <a
                          href={`tel:${location.phoneTel}`}
                          className="text-[var(--ink)] font-medium hover:text-[var(--aub)]"
                        >
                          {location.phone}
                        </a>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[var(--aub)] shrink-0" />
                        <span>{location.hours}</span>
                      </p>
                    </div>

                    {/* 6 Crisp Micro-Actions: tactile 40px+ chips on mobile (no dangling middots!), single row on desktop */}
                    <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 sm:gap-x-3.5 sm:gap-y-2 mt-6 pt-5 border-t border-[var(--line)]">
                      <Link
                        href={`/locations/${location.slug}`}
                        className="min-h-[40px] sm:min-h-0 px-3 sm:px-0 border border-[var(--line)] sm:border-0 inline-flex items-center text-[10px] font-semibold tracking-[0.13em] uppercase text-[var(--ink)] hover:text-[var(--aub)] whitespace-nowrap transition-colors"
                      >
                        SALON PAGE
                      </Link>
                      <span className="hidden sm:inline text-[var(--line)]">·</span>
                      <a
                        href={`tel:${location.phoneTel}`}
                        className="min-h-[40px] sm:min-h-0 px-3 sm:px-0 border border-[var(--line)] sm:border-0 inline-flex items-center text-[10px] font-semibold tracking-[0.13em] uppercase text-[var(--ink)] hover:text-[var(--aub)] whitespace-nowrap transition-colors"
                      >
                        CALL
                      </a>
                      <span className="hidden sm:inline text-[var(--line)]">·</span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${location.name}, I'd like to enquire about booking an appointment.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] sm:min-h-0 px-3 sm:px-0 border border-[var(--line)] sm:border-0 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.13em] uppercase text-[var(--whatsapp)] hover:underline whitespace-nowrap transition-colors"
                      >
                        <MessageCircle className="w-3 h-3" /> WHATSAPP
                      </a>
                      <span className="hidden sm:inline text-[var(--line)]">·</span>
                      <a
                        href={getGoogleMapsDirectionsUrl(location)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] sm:min-h-0 px-3 sm:px-0 border border-[var(--line)] sm:border-0 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.13em] uppercase text-[var(--ink)] hover:text-[var(--aub)] whitespace-nowrap transition-colors"
                      >
                        <Navigation className="w-3 h-3" /> DIRECTIONS
                      </a>
                      <span className="hidden sm:inline text-[var(--line)]">·</span>
                      <button
                        type="button"
                        onClick={() => toggleMap(location.slug)}
                        aria-expanded={mapVisible}
                        className={`min-h-[40px] sm:min-h-0 px-3 sm:px-0 border sm:border-0 inline-flex items-center text-[10px] font-semibold tracking-[0.13em] uppercase whitespace-nowrap transition-colors cursor-pointer ${
                          mapVisible
                            ? "border-[var(--aub)] text-[var(--aub)] sm:underline underline-offset-4"
                            : "border-[var(--line)] text-[var(--ink)] hover:text-[var(--aub)]"
                        }`}
                      >
                        {mapVisible ? "HIDE MAP" : "MAP"}
                      </button>
                      <button
                        type="button"
                        onClick={() => openBooking({ branch: location.name })}
                        className="min-h-[40px] px-4 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase bg-[var(--aub)] text-white hover:bg-[var(--purple)] transition-colors cursor-pointer sm:ml-auto shrink-0"
                      >
                        BOOK
                      </button>
                    </div>
                  </div>

                  {/* Accordion Inline Map Reveal */}
                  <div className={`map-accordion ${mapVisible ? "open" : ""}`}>
                    {mapVisible && (
                      <iframe
                        title={`${location.name} map`}
                        src={getGoogleMapsEmbedUrl(location)}
                        loading="lazy"
                        className="w-full h-[230px] border border-[var(--line)]"
                      />
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="NEED DIRECTIONS OR AVAILABILITY?"
        line1="We're ready whenever"
        line2="you are."
        primaryLabel="BOOK AT YOUR BRANCH"
        secondaryLabel="BROWSE FULL MENU"
        secondaryHref="/services"
      />
    </>
  );
}
