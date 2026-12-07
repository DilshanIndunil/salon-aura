import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aura Salon Sri Lanka handles guest booking enquiries, geolocation requests, and personal data.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)] mt-2">
            Last updated · December 2026
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[#3a3039]">
          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              1. Information We Collect
            </h2>
            <p>
              When you request an appointment or submit a franchise enquiry, we collect only
              the details you voluntarily provide — such as your name, mobile number,
              preferred service, branch, and optional notes — solely to respond to your
              request.
            </p>
          </section>

          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              2. Browser Location (&ldquo;Nearest to Me&rdquo;)
            </h2>
            <p>
              When you tap &ldquo;Nearest to Me&rdquo; on our Locations directory, your
              coordinates are used strictly inside your browser to calculate distance to our
              18 salons and are never stored or transmitted to external tracking servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "24px" }} className="text-[var(--ink)]">
              3. Contact &amp; Data Requests
            </h2>
            <p>
              For any privacy questions or to update your communication preferences, contact
              us at info@salonaura.lk or call Salon Aura Kurunegala on 037 222 1743 / 077 555 4422.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
