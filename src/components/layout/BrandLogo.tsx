"use client";

import React from "react";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ inverted = false, compact = false }: BrandLogoProps) {
  const color = inverted ? "#ffffff" : "#262626";

  if (compact) {
    return (
      <span
        className="font-editorial uppercase tracking-[0.26em] text-[13px] font-medium select-none transition-colors duration-200"
        style={{ color }}
      >
        J.LAMARTINE
      </span>
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center w-[200px] h-[64px] select-none transition-colors duration-200"
      style={{ color }}
    >
      {/* Bespoke J.Lamartine Architectural Heraldic Crest — 1:1 proportion with reference crest */}
      <svg
        width="28"
        height="34"
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-1.5"
      >
        {/* Outer Shield Crest */}
        <path
          d="M20 3C14 3 10.5 4.8 7.5 6.8C8.3 13 8.1 19 6.6 25.5C11.6 32.8 14.3 38.4 16 44.5H24C25.7 38.4 28.4 32.8 33.4 25.5C31.9 19 31.7 13 32.5 6.8C29.5 4.8 26 3 20 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Inner Architectural Frame */}
        <path
          d="M20 7.2C16 7.2 13.4 8.3 11.2 9.6C11.8 14.5 11.6 19.3 10.6 24.1C14.3 29.7 16.5 34.4 17.8 39.8H22.2C23.5 34.4 25.7 29.7 29.4 24.1C28.4 19.3 28.2 14.5 28.8 9.6C26.6 8.3 24 7.2 20 7.2Z"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.75"
        />
        {/* Crown / Archway Accent */}
        <path
          d="M15.5 14H24.5M17 11.5L20 9.5L23 11.5"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Monogram JL */}
        <text
          x="20"
          y="25.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="10.5"
          fontFamily="Georgia, serif"
          letterSpacing="0.5"
        >
          JL
        </text>
        {/* Est. 2014 Micro Rule */}
        <line
          x1="14.5"
          y1="29.5"
          x2="25.5"
          y2="29.5"
          stroke="currentColor"
          strokeWidth="0.65"
          strokeOpacity="0.75"
        />
        <text
          x="20"
          y="36"
          textAnchor="middle"
          fill="currentColor"
          fontSize="4.8"
          fontFamily="sans-serif"
          letterSpacing="0.8"
        >
          2014
        </text>
      </svg>

      {/* Wordmark */}
      <span
        className="font-editorial uppercase text-[13px] leading-none tracking-[0.28em] font-normal whitespace-nowrap"
        style={{ color }}
      >
        J.LAMARTINE
      </span>
    </div>
  );
}
