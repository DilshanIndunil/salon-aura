"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/brand";
import { BrandLogo, BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  TiltCard,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

const OPPORTUNITY_ROUTES = [
  {
    key: "property",
    num: "01",
    selectValue: "I own a property",
    title: "I own a property",
    description:
      "Have 1,500–3,500 sq.ft. on a prominent main road or thriving suburb? Put your property to work with an established luxury salon anchor.",
    image: "/images/franchise-property.jpg",
    cta: "OFFER A PROPERTY",
  },
  {
    key: "franchise",
    num: "02",
    selectValue: "I want to own a franchise",
    title: "I want to own a franchise",
    description:
      "Partner with Aura's leadership to launch a turnkey luxury salon backed by recruitment, academy training, architectural plans, and brand marketing.",
    image: "/images/franchise-owner.jpg",
    cta: "EXPLORE FRANCHISING",
  },
  {
    key: "both",
    num: "03",
    selectValue: "I have both a property and want a franchise",
    title: "I have both",
    description:
      "Combine your prime real estate with full Aura franchise ownership for fast-tracked feasibility evaluation and launch rollout.",
    image: "/images/franchise-hero.jpg",
    cta: "START THE CONVERSATION",
  },
];

const VALUE_BADGES = [
  "ESTABLISHED SALON BRAND",
  "LOCATION GUIDANCE",
  "SALON SETUP JOURNEY",
  "OPERATIONS SUPPORT",
  "MARKETING ECOSYSTEM",
  "ENTREPRENEURSHIP",
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Choose your route",
    desc: "Tell us whether you're offering a property, seeking franchise ownership, or bringing both.",
  },
  {
    num: "02",
    title: "Share the essentials",
    desc: "Send your target suburb, floor area, or investment timeline via our brief enquiry form.",
  },
  {
    num: "03",
    title: "Suitability review",
    desc: "Our expansion directors evaluate catchment demand, visibility, and brand fit.",
  },
  {
    num: "04",
    title: "Direct discussion",
    desc: "Meet our founders and operations team in Colombo to map your blueprint and financials.",
  },
];

function FranchiseFormInner() {
  const searchParams = useSearchParams();
  const [opportunity, setOpportunity] = useState("I want to own a franchise");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [propertyStatus, setPropertyStatus] = useState("");
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const r = searchParams.get("route");
    const matched = OPPORTUNITY_ROUTES.find((o) => o.key === r);
    if (matched) setOpportunity(matched.selectValue);
  }, [searchParams]);

  const selectRouteAndScroll = (selectValue: string) => {
    setOpportunity(selectValue);
    setSubmittedUrl(null);
    document.getElementById("franchise-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Aura Salon Expansion Team — Franchise / Property Enquiry:",
      `• Opportunity: ${opportunity}`,
      `• Name: ${name}`,
      `• Mobile: ${mobile}`,
      `• Email: ${email}`,
      `• Town / Preferred Area: ${area}`,
      propertyStatus ? `• Property Size / Status: ${propertyStatus}` : null,
      message ? `• Message: ${message}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* 1. Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/franchise-hero.jpg"
          alt="Aura Salon Franchise Opportunity"
          factor={0.12}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-20">
          <div className="max-w-2xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> AN EXCITING BUSINESS OPPORTUNITY
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["Build a beauty business", "with a brand behind you."]}
            />
            <p className="lead on-dark">
              Join Sri Lanka&apos;s most refined modern salon network — engineered for
              consistent guest loyalty, strong unit economics, and proud local ownership.
            </p>
            <div className="mt-8">
              <MagneticWrap>
                <a href="#paths" className="btn btn-white">
                  CHOOSE YOUR ROUTE <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Editorial Split Photo Route Cards */}
      <section id="paths" className="py-20 sm:py-26 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> THREE WAYS TO PARTNER
              </div>
              <SplitHeading
                as="h2"
                lines={["Select the path", "that fits you."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Choose the partnership model that matches where you are today — tapping any
              card pre-fills our direct enquiry form below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {OPPORTUNITY_ROUTES.map((route, idx) => (
              <Reveal
                key={route.key}
                delayMs={idx * 90}
                className="segment-card border border-[var(--line)] bg-white flex flex-col overflow-hidden group"
              >
                <TiltCard className="rounded-none aspect-[4/3] bg-[#1a1019]">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="visual-card-scrim" />
                  <span
                    style={{ fontFamily: "var(--serif)", fontSize: "42px", lineHeight: 1 }}
                    className="absolute bottom-4 left-6 z-10 text-white"
                  >
                    {route.num}
                  </span>
                </TiltCard>

                <div className="p-7 sm:p-8 flex flex-col justify-between flex-1 gap-6">
                  <div className="space-y-3">
                    <h3
                      style={{ fontFamily: "var(--serif)", fontSize: "28px", lineHeight: 1.12 }}
                      className="text-[var(--ink)]"
                    >
                      {route.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {route.description}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => selectRouteAndScroll(route.selectValue)}
                      className="pill-btn pill-btn-outline"
                    >
                      <span>{route.cta}</span>
                      <span className="pill-arrow">
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Split Brand Showcase Band */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-y border-[var(--line)]">
        <div
          className="lg:col-span-5 flex flex-col items-center justify-center p-14 sm:p-20 text-white relative overflow-hidden"
          style={{
            background: "linear-gradient(130deg, #2e160d 0%, #4a2618 100%)",
          }}
        >
          <BrandWatermark
            tone="dark"
            className="absolute -left-20 -bottom-20 w-[340px] h-[340px]"
          />
          <div className="relative z-10 text-center space-y-5">
            <BrandLogo variant="light" className="scale-125" />
            <p className="text-xs tracking-[0.22em] uppercase text-[var(--orchid)] pt-2">
              KURUNEGALA FLAGSHIP · WAYAMBA EXPANSION
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[var(--warm)] p-8 sm:p-14 lg:p-18 flex flex-col justify-center space-y-5">
          <div className="eyebrow">
            <span className="eyebrow-spark">✦</span> LET&apos;S GROOM SRI LANKA TOGETHER
          </div>
          <SplitHeading
            as="h2"
            lines={["Everything you need", "to launch with confidence."]}
            className="display !leading-[1.08]"
          />
          <p className="lead">
            From architectural layout and supplier procurement to academy-trained stylists
            and digital booking demand, Aura turns complex salon operations into a refined,
            repeatable system.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {VALUE_BADGES.map((badge) => (
              <div
                key={badge}
                className="bg-white border border-[var(--line)] px-4 py-3.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[var(--aub)]"
              >
                ✦ {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-Step Process Strip */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> WHAT HAPPENS NEXT?
              </div>
              <SplitHeading
                as="h2"
                lines={["A clear first", "conversation."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              From your initial note to opening-day launch, every milestone follows a
              structured, transparent roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)]">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal
                key={step.num}
                delayMs={idx * 70}
                className="editorial-card border-r border-b border-[var(--line)] p-7 space-y-3 bg-white"
              >
                <span
                  style={{ fontFamily: "var(--serif)", fontSize: "38px", lineHeight: 1 }}
                  className="text-[var(--aub)] block"
                >
                  {step.num}
                </span>
                <h3
                  style={{ fontFamily: "var(--serif)", fontSize: "23px" }}
                  className="text-[var(--ink)]"
                >
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Franchise Enquiry Form */}
      <section id="franchise-form" className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -top-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> START A CONVERSATION
            </div>
            <SplitHeading
              as="h2"
              lines={["Share your", "opportunity."]}
              className="display"
            />
            <p className="lead">
              Tell us a little about your location or entrepreneurial goals. Our expansion
              directors review every submission confidentially.
            </p>

            <div className="space-y-4 pt-2 border-t border-[var(--line)]">
              <div>
                <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-[var(--aub)]">
                  For Property Owners
                </h4>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Ideal spaces offer 1,500+ sq.ft., clear main-road frontage, and dedicated
                  customer parking.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-[var(--aub)]">
                  For Franchise Partners
                </h4>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Prior salon experience isn&apos;t mandatory — passion for service excellence
                  and hands-on leadership matter most.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-[var(--aub)]">
                  For Property + Franchise Partners
                </h4>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Bringing both location and ownership fast-tracks site feasibility, interior
                  architecture, and academy team placement.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[var(--line)] p-7 sm:p-10 shadow-sm">
            {submittedUrl ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[var(--aub)] mx-auto" />
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "30px" }}>
                  Enquiry prepared for our expansion team
                </h3>
                <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. Your enquiry for{" "}
                  <strong>{opportunity}</strong> is ready to send on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-aub"
                  >
                    OPEN WHATSAPP <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="btn btn-outline"
                  >
                    EDIT DETAILS
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="franchise-opportunity"
                    className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                  >
                    Your opportunity *
                  </label>
                  <select
                    id="franchise-opportunity"
                    name="opportunity"
                    value={opportunity}
                    onChange={(e) => setOpportunity(e.target.value)}
                    className="w-full border border-[var(--line)] px-4 py-3 text-sm bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
                  >
                    {OPPORTUNITY_ROUTES.map((r) => (
                      <option key={r.key} value={r.selectValue}>
                        {r.selectValue}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="franchise-name"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Your name *
                    </label>
                    <input
                      id="franchise-name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="franchise-mobile"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Mobile number *
                    </label>
                    <input
                      id="franchise-mobile"
                      name="tel"
                      autoComplete="tel"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="077 XXX XXXX"
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="franchise-email"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Email address (Optional)
                    </label>
                    <input
                      id="franchise-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.lk"
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="franchise-area"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Town / preferred area *
                    </label>
                    <input
                      id="franchise-area"
                      name="area"
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. Galle, Kurunegala, Colombo 04"
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="franchise-property-status"
                    className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                  >
                    Property size / status
                  </label>
                  <input
                    id="franchise-property-status"
                    name="propertyStatus"
                    type="text"
                    value={propertyStatus}
                    onChange={(e) => setPropertyStatus(e.target.value)}
                    placeholder="e.g. 2,200 sq.ft., ground floor"
                    className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="franchise-message"
                    className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="franchise-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share any additional background, timeline, or questions..."
                    className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)] resize-none"
                  />
                </div>

                <button type="submit" className="btn btn-aub w-full py-4 mt-2">
                  SEND ENQUIRY ON WHATSAPP <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. Closing Conversion Band */}
      <ClosingCta
        eyebrow="SALON AURA · KURUNEGALA"
        line1="Bring the right place and"
        line2="the right ambition together."
        primaryLabel="CHOOSE YOUR ROUTE"
        primaryHref="#paths"
        secondaryLabel="VISIT OUR STUDIOS"
        secondaryHref="/locations"
      />
    </>
  );
}

export default function FranchisePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <FranchiseFormInner />
    </Suspense>
  );
}
