import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandWatermark } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <section className="lavender-wash min-h-[76vh] flex items-center py-24 relative overflow-hidden">
      <BrandWatermark className="absolute -right-24 -bottom-24 w-[440px] h-[440px]" />

      <div className="wrap relative z-10 text-center max-w-2xl mx-auto space-y-6">
        <div className="eyebrow justify-center">
          <span className="eyebrow-spark">✦</span> 404 · PAGE NOT FOUND
        </div>

        <h1 className="display text-[var(--ink)]">
          This page has{" "}
          <span className="display-accent">stepped out.</span>
        </h1>

        <p className="lead mx-auto text-center">
          The page you&apos;re looking for may have moved or no longer exists. Explore our
          214 published beauty &amp; grooming services or find your nearest Aura salon.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Link href="/" className="btn btn-aub">
            RETURN HOME <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/services" className="btn btn-outline">
            EXPLORE SERVICES
          </Link>
        </div>
      </div>
    </section>
  );
}
