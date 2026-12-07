"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { useAppModal } from "./AppContext";
import { SALON_LOCATIONS } from "@/data/locations";
import { buildWhatsAppUrl } from "@/data/brand";

const BOOKING_CATEGORIES = [
  "Hair",
  "Skin",
  "Nails",
  "Body",
  "Waxing",
  "Men's grooming",
  "Bridal",
  "Kids",
];

export function BookingModal() {
  const { bookingOpen, bookingPrefill, closeBooking } = useAppModal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Hair");
  const [branch, setBranch] = useState(SALON_LOCATIONS[0].name);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (bookingOpen) {
      setSubmittedUrl(null);
      if (bookingPrefill.service) setService(bookingPrefill.service);
      if (bookingPrefill.branch) setBranch(bookingPrefill.branch);
      if (bookingPrefill.note) setNotes(bookingPrefill.note);
      document.body.style.overflow = "hidden";
      window.setTimeout(() => firstInputRef.current?.focus(), 80);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen, bookingPrefill]);

  useEffect(() => {
    if (!bookingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bookingOpen, closeBooking]);

  if (!bookingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Aura Salon, I would like to book an appointment:`,
      `• Name: ${name}`,
      `• Mobile: ${phone}`,
      `• Service: ${service}`,
      `• Branch: ${branch}`,
      date ? `• Preferred Date: ${date}` : null,
      notes ? `• Notes: ${notes}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[1300] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="modal-backdrop-anim absolute inset-0 bg-[#171017]/75 backdrop-blur-md"
        onClick={closeBooking}
      />

      <div className="modal-card-anim relative z-10 w-full max-w-[640px] max-h-[92vh] overflow-y-auto bg-white border border-[var(--line)] shadow-2xl p-7 sm:p-10">
        <button
          type="button"
          onClick={closeBooking}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-[var(--line)] text-[var(--ink)] hover:border-[var(--aub)] hover:text-[var(--aub)] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="eyebrow">
          <span className="eyebrow-spark">✦</span> BOOK WITH AURA
        </div>
        <h2
          id="booking-modal-title"
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(30px, 4vw, 42px)",
            lineHeight: 1.04,
            fontWeight: 400,
          }}
          className="mt-3 mb-2 text-[var(--ink)]"
        >
          Your appointment,{" "}
          <span className="text-[var(--aub)]">made easy.</span>
        </h2>
        <p className="text-sm text-[var(--muted)] mb-7">
          Share your preferred service and branch. Our concierge team confirms your slot directly on WhatsApp within minutes.
        </p>

        {submittedUrl ? (
          <div className="bg-[var(--lav)] border border-[var(--line)] p-6 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-[var(--aub)] mx-auto" />
            <h3
              style={{ fontFamily: "var(--serif)", fontSize: "26px" }}
              className="text-[var(--ink)]"
            >
              Appointment request ready
            </h3>
            <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
              We&apos;ve prepared your booking summary for <strong>{service}</strong> at{" "}
              <strong>{branch}</strong>. If WhatsApp didn&apos;t open automatically, tap below.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
                onClick={closeBooking}
                className="btn btn-outline"
              >
                RETURN TO SITE
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                >
                  Your name *
                </label>
                <input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  ref={firstInputRef}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)] transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                >
                  Mobile number *
                </label>
                <input
                  id="booking-phone"
                  name="tel"
                  autoComplete="tel"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="077 XXX XXXX"
                  className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                >
                  Service
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] bg-white focus:outline-none focus:border-[var(--aub)]"
                >
                  {BOOKING_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="booking-branch"
                  className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
                >
                  Preferred branch
                </label>
                <select
                  id="booking-branch"
                  name="branch"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] bg-white focus:outline-none focus:border-[var(--aub)]"
                >
                  {SALON_LOCATIONS.map((loc) => (
                    <option key={loc.slug} value={loc.name}>
                      {loc.name} ({loc.area})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-date"
                className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
              >
                Preferred date
              </label>
              <input
                id="booking-date"
                name="date"
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-1.5"
              >
                Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us the look or treatment you have in mind..."
                className="w-full border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)] resize-none"
              />
            </div>

            <button type="submit" className="btn btn-aub w-full py-4 mt-2">
              CONTINUE TO WHATSAPP <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
