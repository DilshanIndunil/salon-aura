"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, X } from "lucide-react";
import { useAppModal } from "./AppContext";

const FILM_CHAPTERS = [
  {
    eyebrow: "CHAPTER 01 · THE SANCTUARY",
    caption:
      "Two generations. One shared vision to groom Sri Lanka with calm, modern artistry.",
    image: "/images/founders-story.jpg",
  },
  {
    eyebrow: "CHAPTER 02 · EVERY CRAFT UNDER ONE ROOF",
    caption:
      "Hair, skin, nails, body rituals, men's grooming & bespoke bridal in Kurunegala.",
    image: "/images/hero-services.jpg",
  },
  {
    eyebrow: "CHAPTER 03 · TIMELESS BRIDAL RADIANCE",
    caption: "From first glow to final vow — crafted for calm wedding mornings.",
    image: "/images/service-bridal-mobile.jpg",
  },
  {
    eyebrow: "CHAPTER 04 · EMPOWERING TALENT",
    caption:
      "Building Sri Lanka's next generation of stylists, colourists, and salon entrepreneurs.",
    image: "/images/franchise-hero.jpg",
  },
];

export function CorporateFilmModal() {
  const { filmOpen, closeFilm } = useAppModal();
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!filmOpen) return;
    setChapter(0);
    setProgress(0);
    setPlaying(true);
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFilm();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [filmOpen, closeFilm]);

  useEffect(() => {
    if (!filmOpen || !playing) return;
    const tick = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapter((c) => (c + 1) % FILM_CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(tick);
  }, [filmOpen, playing]);

  if (!filmOpen) return null;

  const active = FILM_CHAPTERS[chapter];

  return (
    <div
      className="fixed inset-0 z-[1350] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Aura Salon Corporate Film"
    >
      <div
        className="modal-backdrop-anim absolute inset-0 bg-[#120a12]/90 backdrop-blur-md"
        onClick={closeFilm}
      />

      <button
        type="button"
        onClick={closeFilm}
        aria-label="Close corporate film"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[var(--ink)] flex items-center justify-center shadow-lg hover:bg-[var(--lav)] hover:text-[var(--aub)] transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Responsive Cinema Card: Stacked cleanly on mobile (< sm), overlaid widescreen on desktop (sm+) */}
      <div className="modal-card-anim relative z-10 w-full max-w-[960px] bg-[#171017] rounded-2xl overflow-hidden shadow-2xl border border-white/15 flex flex-col">
        {/* Mobile Top Metadata Header (outside image so zero overlap!) */}
        <div className="sm:hidden flex items-center justify-between px-4 py-3 bg-[#1d111c] border-b border-white/10 text-white/80 text-[10px] tracking-[0.18em] uppercase">
          <span>✦ AURA CORPORATE FILM</span>
          <span>
            0{chapter + 1} / 0{FILM_CHAPTERS.length}
          </span>
        </div>

        {/* Visual Stage */}
        <div className="relative aspect-[4/3] sm:aspect-video w-full overflow-hidden bg-[#140b13]">
          {FILM_CHAPTERS.map((ch, idx) => (
            <img
              key={ch.eyebrow}
              src={ch.image}
              alt={ch.eyebrow}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-1000 ${
                idx === chapter
                  ? "opacity-100 scale-105"
                  : "opacity-0 scale-100 pointer-events-none"
              }`}
            />
          ))}
          <div
            className="hidden sm:block absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(16,9,16,0.92) 0%, rgba(16,9,16,0.28) 45%, rgba(16,9,16,0.35) 100%)",
            }}
          />

          {/* Desktop Overlaid Header */}
          <div className="hidden sm:flex absolute top-5 left-6 right-6 items-center justify-between text-white/80 text-[10px] tracking-[0.2em] uppercase">
            <span>✦ AURA SALON · CORPORATE FILM</span>
            <span>
              0{chapter + 1} / 0{FILM_CHAPTERS.length}
            </span>
          </div>

          {/* Desktop Overlaid Caption & Controls */}
          <div className="hidden sm:block absolute bottom-6 left-6 right-6 text-white space-y-4">
            <div className="eyebrow on-dark">
              <span className="eyebrow-spark">✦</span> {active.eyebrow}
            </div>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(24px, 3vw, 34px)",
                lineHeight: 1.15,
              }}
              className="max-w-2xl"
            >
              {active.caption}
            </p>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="w-10 h-10 rounded-full bg-white text-[var(--ink)] flex items-center justify-center hover:bg-[var(--lav)] transition-colors cursor-pointer"
                aria-label={playing ? "Pause film" : "Play film"}
              >
                {playing ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>

              <div className="flex-1 grid grid-cols-4 gap-2">
                {FILM_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.eyebrow}
                    type="button"
                    onClick={() => {
                      setChapter(idx);
                      setProgress(0);
                    }}
                    aria-label={`Jump to chapter ${idx + 1}`}
                    className="h-1.5 bg-white/25 overflow-hidden rounded-full cursor-pointer"
                  >
                    <div
                      className="h-full bg-[var(--orchid)] transition-all duration-100"
                      style={{
                        width:
                          idx < chapter
                            ? "100%"
                            : idx === chapter
                              ? `${progress}%`
                              : "0%",
                      }}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setChapter(0);
                  setProgress(0);
                  setPlaying(true);
                }}
                className="w-9 h-9 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Restart film"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Caption & Controls Dock (Zero overlap with photo!) */}
        <div className="sm:hidden p-5 bg-[#1b0f1a] text-white space-y-4">
          <div className="eyebrow on-dark">
            <span className="eyebrow-spark">✦</span> {active.eyebrow}
          </div>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "21px",
              lineHeight: 1.24,
            }}
            className="text-white"
          >
            {active.caption}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="w-10 h-10 rounded-full bg-white text-[var(--ink)] flex items-center justify-center shrink-0 cursor-pointer"
              aria-label={playing ? "Pause film" : "Play film"}
            >
              {playing ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <div className="flex-1 grid grid-cols-4 gap-1.5">
              {FILM_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.eyebrow}
                  type="button"
                  onClick={() => {
                    setChapter(idx);
                    setProgress(0);
                  }}
                  aria-label={`Jump to chapter ${idx + 1}`}
                  className="h-2 bg-white/25 overflow-hidden rounded-full cursor-pointer"
                >
                  <div
                    className="h-full bg-[var(--orchid)] transition-all duration-100"
                    style={{
                      width:
                        idx < chapter
                          ? "100%"
                          : idx === chapter
                            ? `${progress}%`
                            : "0%",
                    }}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setChapter(0);
                setProgress(0);
                setPlaying(true);
              }}
              className="w-10 h-10 rounded-full border border-white/30 text-white flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Restart film"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
