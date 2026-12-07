"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useAppModal } from "./AppContext";

export function ArticleBookingCallout({
  service,
  href,
}: {
  service: string;
  href: string;
}) {
  const { openBooking } = useAppModal();

  return (
    <div className="bg-[var(--aub)] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="space-y-2">
        <div className="eyebrow on-dark">
          <span className="eyebrow-spark">✦</span> EXPERIENCE IT AT AURA
        </div>
        <h3
          style={{ fontFamily: "var(--serif)", fontSize: "30px", lineHeight: 1.1 }}
          className="text-white"
        >
          Ready to book your {service.toLowerCase()} ritual?
        </h3>
        <p className="text-sm text-white/80 max-w-md">
          Speak with a senior Aura specialist at any of our 18 Sri Lankan salons.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 shrink-0">
        <button
          type="button"
          onClick={() => openBooking({ service })}
          className="btn btn-white"
        >
          BOOK NOW <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <Link href={href} className="btn btn-outline-light">
          SEE PRICES
        </Link>
      </div>
    </div>
  );
}
