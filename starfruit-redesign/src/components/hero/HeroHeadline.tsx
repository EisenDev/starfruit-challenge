"use client";

import React from "react";
import SectionLabel from "@/components/ui/section-label";

export default function HeroHeadline() {
  return (
    <div className="flex flex-col gap-4">
      {/* Desktop Tagline */}
      <SectionLabel className="hidden md:inline-flex font-sans text-[11px] font-medium tracking-wider text-[#2F6A52] normal-case">
        Time is Money. We Save You Both.
      </SectionLabel>

      {/* Mobile Tagline */}
      <div className="flex md:hidden flex-col items-center gap-1.5 mb-1">
        <span className="font-sans text-[9px] font-bold tracking-widest text-[#D8923A] uppercase">
          PROCUREMENT INTELLIGENCE FOR RESTAURANTS
        </span>
        {/* Decorative thin line */}
        <div className="w-12 h-[1.5px] bg-[#D8923A]/40 rounded-full" />
      </div>

      {/* Main Display Heading */}
      <h1
        className="font-display font-bold text-[#1C1C1C] tracking-tight text-center md:text-left"
        style={{ fontSize: "clamp(1.85rem, 5vw, 4.2rem)" }}
      >
        {/* Desktop Layout */}
        <span className="hidden md:inline leading-[1.1]">
          Restaurants
          <br />
          are working
          <br />
          harder than ever
          <br />
          <span className="relative inline-block mt-1">
            <span className="font-bold italic text-[#D8923A]">
              while keeping
              <br />
              less profit.
            </span>
            <span
              className="absolute left-0 h-[3.5px] bg-[#2F6A52] rounded-full"
              style={{
                bottom: "-2px",
                right: 0,
              }}
            />
          </span>
        </span>

        {/* Mobile Layout */}
        <span className="inline md:hidden leading-[1.2]">
          Restaurants are
          <br />
          working harder
          <br />
          than ever while
          <br />
          <span className="relative inline-block mt-1">
            <span className="font-bold italic text-[#D8923A]">
              keeping less profit.
            </span>
            {/* Custom wavy underline */}
            <svg
              className="absolute left-0 -bottom-1.5 w-full h-[6px]"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 5 Q 25 1 50 5 T 100 5"
                stroke="#2F6A52"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>
      </h1>
    </div>
  );
}
