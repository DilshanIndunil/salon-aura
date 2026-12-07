"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, CheckCircle2, GraduationCap } from "lucide-react";
import {
  ACADEMY_BADGES,
  ACADEMY_COURSES,
  ACADEMY_JOURNEY,
  AcademyCategory,
} from "@/data/academy";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { BrandWatermark } from "@/components/BrandLogo";
import {
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SplitHeading,
  WipeReveal,
} from "@/components/MotionPrimitives";
import { ClosingCta } from "@/components/ClosingCta";

const FILTER_TABS: { key: AcademyCategory; label: string }[] = [
  { key: "ALL", label: "ALL PROGRAMMES" },
  { key: "DIPLOMA", label: "DIPLOMA" },
  { key: "BRIDAL", label: "BRIDAL" },
  { key: "HAIR & SKIN", label: "HAIR & SKIN" },
  { key: "NAILS & GROOMING", label: "NAILS & GROOMING" },
];

export default function AcademyPage() {
  const [activeCategory, setActiveCategory] = useState<AcademyCategory>("ALL");
  const [selectedCourse, setSelectedCourse] = useState(ACADEMY_COURSES[0].title);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [schedule, setSchedule] = useState("Weekday Batch");
  const [experience, setExperience] = useState("Complete Beginner");
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const visibleCourses =
    activeCategory === "ALL"
      ? ACADEMY_COURSES
      : ACADEMY_COURSES.filter((c) => c.category === activeCategory);

  const handleApplyForCourse = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setSubmittedUrl(null);
    document.getElementById("academy-apply")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Salon AURA Academy (Kurunegala) — Course Enrolment & Prospectus Enquiry:",
      `• Programme: ${selectedCourse}`,
      `• Student Name: ${fullName}`,
      `• Mobile / WhatsApp: ${mobile}`,
      `• Preferred Schedule: ${schedule}`,
      `• Current Level: ${experience}`,
      notes ? `• Notes: ${notes}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* 1. Academy Page Hero */}
      <section className="page-hero">
        <ParallaxImage
          src="/images/franchise-hero.jpg"
          alt="Salon AURA Beauty Academy Kurunegala"
          className="!object-[62%_20%] md:!object-center"
          factor={0.035}
        />
        <div className="page-hero-scrim" />

        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-xl">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> SALON AURA &amp; ACADEMY · KURUNEGALA
            </div>
            <SplitHeading
              as="h1"
              immediate
              onDark
              lines={["Master the art", "of modern beauty."]}
            />
            <p className="lead on-dark">
              Hands-on hairdressing, couture bridal dressing, colour science, skin therapy,
              and nail artistry taught inside our active Kurunegala flagship at 89A Negombo
              Road.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <MagneticWrap className="w-full sm:w-auto">
                <a href="#academy-apply" className="btn btn-white w-full sm:w-auto">
                  APPLY FOR NEXT INTAKE <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </MagneticWrap>
              <a href="#courses" className="btn btn-outline-light w-full sm:w-auto">
                EXPLORE COURSES <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Programmes Grid */}
      <section id="courses" className="py-20 sm:py-26 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-spark">✦</span> CAREER &amp; SPECIALIST PROGRAMMES
                </div>
              </Reveal>
              <SplitHeading
                as="h2"
                lines={["Practical training built", "for real salon careers."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Small-batch classes led by senior stylists — combining clear theory with live
              studio practice so you graduate ready for clients or your own studio.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`min-h-[40px] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--aub)] text-white border-[var(--aub)]"
                      : "bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--aub)] hover:text-[var(--aub)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 6 Editorial Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course, idx) => (
              <Reveal
                key={course.id}
                delayMs={(idx % 3) * 80}
                className="segment-card relative border border-[var(--line)] p-7 sm:p-8 flex flex-col justify-between gap-7 overflow-hidden bg-white"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, #ffffff 62%, #f8ebdd 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{ fontFamily: "var(--serif)", fontSize: "68px", lineHeight: 0.85 }}
                  className="absolute top-4 right-5 text-[var(--aub)]/10 select-none pointer-events-none z-10"
                >
                  {course.num}
                </span>

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 pr-14">
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 bg-[var(--lav)] text-[var(--aub)]">
                      {course.duration}
                    </span>
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[var(--purple)]">
                      {course.level}
                    </span>
                  </div>

                  <h3
                    style={{ fontFamily: "var(--serif)", fontSize: "27px", lineHeight: 1.14 }}
                    className="text-[var(--ink)]"
                  >
                    {course.title}
                  </h3>

                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {course.summary}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[var(--line)]">
                    {course.modules.map((m) => (
                      <li
                        key={m}
                        className="flex items-start gap-2 text-xs text-[var(--ink)] leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-[var(--purple)] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 space-y-3 pt-2 border-t border-[var(--line)]">
                  <div className="text-[10.5px] text-[var(--muted)] flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[var(--aub)] shrink-0" />
                    <span>{course.outcome}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyForCourse(course.title)}
                    className="pill-btn pill-btn-outline"
                  >
                    <span>ENQUIRE &amp; APPLY</span>
                    <span className="pill-arrow">
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live Studio Training Split Band (Deep Velvet Espresso) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[var(--aub)] text-white">
        <WipeReveal className="relative min-h-[380px] lg:min-h-[560px] overflow-hidden">
          <img
            src="/images/hero-services.jpg"
            alt="Hands-on mentorship inside Salon AURA Academy Kurunegala"
            className="w-full h-full object-cover object-right sm:object-center"
          />
        </WipeReveal>

        <div className="flex items-center px-6 sm:px-14 lg:px-20 py-16 sm:py-22">
          <div className="max-w-xl space-y-6">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> REAL SALON FLOOR EXPERIENCE
            </div>
            <SplitHeading
              as="h2"
              onDark
              lines={["Learn inside an active", "luxury studio."]}
              className="display"
            />
            <p className="lead on-dark">
              Unlike crowded classroom-only courses, Salon AURA Academy trains you directly
              at our 89A Negombo Road flagship — surrounded by real bridal mornings, colour
              consultations, and modern salon discipline.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {ACADEMY_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="border border-white/18 bg-white/6 px-4 py-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-[var(--orchid)]"
                >
                  ✦ {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Step Student Journey */}
      <section className="py-20 sm:py-24 bg-[var(--primary-bg)]">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-spark">✦</span> YOUR STUDENT JOURNEY
              </div>
              <SplitHeading
                as="h2"
                lines={["From first lesson", "to certified artist."]}
                className="display mt-3"
              />
            </div>
            <p className="lead lg:max-w-md">
              Structured step-by-step progression designed to welcome complete beginners as
              well as stylists upgrading their craft.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)]">
            {ACADEMY_JOURNEY.map((step, idx) => (
              <Reveal
                key={step.num}
                delayMs={idx * 70}
                className="editorial-card border-r border-b border-[var(--line)] p-7 space-y-3 bg-white"
              >
                <span
                  style={{ fontFamily: "var(--serif)", fontSize: "38px", lineHeight: 1 }}
                  className="text-[var(--purple)] block"
                >
                  {step.num}
                </span>
                <h3
                  style={{ fontFamily: "var(--serif)", fontSize: "24px" }}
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

      {/* 5. Interactive Enrolment & Prospectus Enquiry Form */}
      <section id="academy-apply" className="lavender-wash py-20 sm:py-26">
        <BrandWatermark className="absolute -right-24 -top-24 w-[420px] h-[420px]" />
        <div className="wrap relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> NEXT INTAKE · KURUNEGALA
            </div>
            <SplitHeading
              as="h2"
              lines={["Request fees &", "intake dates."]}
              className="display"
            />
            <p className="lead">
              Select your preferred programme below to receive current intake dates, course
              fee plans, and starter kit guidance directly on WhatsApp.
            </p>

            <div className="space-y-4 pt-3 border-t border-[var(--line)] text-sm text-[var(--muted)]">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)]">
                  Academy Campus
                </span>
                <span className="text-[var(--ink)]">{BRAND.flagshipAddress}</span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)]">
                  Direct Admissions Hotline
                </span>
                <a
                  href={`tel:${BRAND.hotlineTel}`}
                  className="text-[var(--ink)] font-medium hover:text-[var(--aub)]"
                >
                  {BRAND.hotlineDisplay}
                </a>{" "}
                ·{" "}
                <a
                  href={`tel:${BRAND.enquiriesTel}`}
                  className="text-[var(--ink)] font-medium hover:text-[var(--aub)]"
                >
                  {BRAND.enquiriesDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[var(--line)] p-7 sm:p-10 shadow-sm">
            {submittedUrl ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[var(--aub)] mx-auto" />
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "30px" }}>
                  Academy enquiry ready
                </h3>
                <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
                  Thank you, <strong>{fullName}</strong>. Your prospectus &amp; intake
                  request for <strong>{selectedCourse}</strong> is prepared for WhatsApp.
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
                    htmlFor="academy-course"
                    className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                  >
                    Preferred programme *
                  </label>
                  <select
                    id="academy-course"
                    name="course"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full border border-[var(--line)] px-4 py-3 text-sm bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
                  >
                    {ACADEMY_COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title} ({c.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="academy-name"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Your name *
                    </label>
                    <input
                      id="academy-name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="academy-mobile"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="academy-mobile"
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
                      htmlFor="academy-schedule"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Preferred batch
                    </label>
                    <select
                      id="academy-schedule"
                      name="schedule"
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
                    >
                      <option value="Weekday Batch">Weekday Batch</option>
                      <option value="Weekend Batch (Sat/Sun)">Weekend Batch (Sat/Sun)</option>
                      <option value="Flexible / Ask Coordinator">
                        Flexible / Ask Coordinator
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="academy-experience"
                      className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                    >
                      Experience level
                    </label>
                    <select
                      id="academy-experience"
                      name="experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full border border-[var(--line)] px-4 py-3 text-sm bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
                    >
                      <option value="Complete Beginner">Complete Beginner</option>
                      <option value="Basic Self-Taught">Basic / Self-Taught</option>
                      <option value="Working Salon Stylist">Working Salon Stylist</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="academy-notes"
                    className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                  >
                    Questions (Optional)
                  </label>
                  <textarea
                    id="academy-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask about next intake date, fees, or starter kit..."
                    className="w-full border border-[var(--line)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--aub)] resize-none"
                  />
                </div>

                <button type="submit" className="btn btn-aub w-full py-4 mt-2">
                  REQUEST PROSPECTUS ON WHATSAPP <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. Closing Conversion Band */}
      <ClosingCta
        eyebrow="SALON AURA ACADEMY · KURUNEGALA"
        line1="Turn your passion into"
        line2="a timeless craft."
        primaryLabel="APPLY FOR NEXT INTAKE"
        primaryHref="#academy-apply"
        secondaryLabel="VISIT OUR CAMPUS"
        secondaryHref="/locations/negombo-road-kurunegala"
      />
    </>
  );
}
