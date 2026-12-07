import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Aura Salon Sri Lanka terms of service, published pricing policy, and booking guidelines.",
};

export default function TermsPage() {
  return (
    <section className="py-20 bg-white">
      <div className="wrap max-w-3xl space-y-8">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-spark">✦</span> LEGAL
          </div>
          <h1
            style={{ fontFamily: "var(--serif)", fontSize: "clamp(36px, 5vw, 54px)", lineHeight: 1.04 }}
            className="mt-3 text-[var(--ink)]"
          >
            Terms &amp; Conditions
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)] mt-2">
            Last updated · December 2026
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[#3a3039]">
          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              1. Published Pricing &amp; Consultations
            </h2>
            <p>
              All prices displayed across Aura Salon Sri Lanka are published starting rates in
              Sri Lankan Rupees (LKR). Final service pricing is confirmed transparently prior
              to treatment where hair length, thickness, or bespoke colour formulations apply.
            </p>
          </section>

          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              2. Appointments &amp; Rescheduling
            </h2>
            <p>
              Appointments booked online or via WhatsApp are confirmed by your chosen branch.
              Should your plans change, we kindly appreciate at least 4 hours&apos; notice so
              our stylists can accommodate waiting guests.
            </p>
          </section>

          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              3. Bridal Reservations
            </h2>
            <p>
              Bridal and pre-bridal packages are secured upon completion of your initial
              consultation and advance reservation deposit at your chosen flagship branch.
            </p>
          </section>

          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              4. Promotional Offers
            </h2>
            <p>
              Monthly campaigns and branch-specific offers are valid during their published
              dates and cannot normally be combined with other discount vouchers unless
              explicitly stated.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
