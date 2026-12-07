"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "light" | "purple";
  className?: string;
}

export function BrandLogo({ variant = "purple", className = "" }: BrandLogoProps) {
  const fill = variant === "light" ? "#FFFFFF" : "#3D241C";
  const accent = variant === "light" ? "#E3C79E" : "#9E7342";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 4C11.163 4 4 11.163 4 20c0 6.1 3.42 11.4 8.45 14.1"
          stroke={accent}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M20 36c8.837 0 16-7.163 16-16 0-5.4-2.68-10.17-6.78-13.06"
          stroke={fill}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M13.5 28.5L20 11.5L26.5 28.5"
          stroke={fill}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.8 23.2C17.8 21.8 22.2 21.8 24.2 23.2"
          stroke={accent}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M20 6.8L21 9L23.2 10L21 11L20 13.2L19 11L16.8 10L19 9L20 6.8Z"
          fill={accent}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          style={{
            fontFamily: "var(--serif)",
            fontSize: "24px",
            letterSpacing: "0.08em",
            color: fill,
            fontWeight: 400,
          }}
        >
          SALON AURA
        </span>
        <span
          style={{
            fontSize: "7.5px",
            letterSpacing: "0.3em",
            color: accent,
            textTransform: "uppercase",
            marginTop: "2px",
            fontWeight: 600,
          }}
        >
          KURUNEGALA · SRI LANKA
        </span>
      </span>
    </span>
  );
}

export function BrandWatermark({
  tone = "lavender",
  className = "",
}: {
  tone?: "lavender" | "dark";
  className?: string;
}) {
  const stroke =
    tone === "dark" ? "rgba(227, 199, 158, 0.08)" : "rgba(158, 115, 66, 0.085)";

  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="210" cy="210" r="196" stroke={stroke} strokeWidth="1.5" />
      <circle cx="210" cy="210" r="144" stroke={stroke} strokeWidth="1.2" />
      <path
        d="M112 318C148 200 182 118 210 74C238 118 272 200 308 318"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M138 242C176 212 244 212 282 242"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M210 26L218 52L244 60L218 68L210 94L202 68L176 60L202 52L210 26Z"
        fill={stroke}
      />
    </svg>
  );
}
