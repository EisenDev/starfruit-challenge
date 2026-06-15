"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function HeroActions() {
  return (
    <div className="flex flex-col md:flex-row gap-3 items-center w-full max-w-[340px] md:max-w-none mx-auto md:mx-0">
      {/* Primary CTA — deep forest green pill */}
      <button
        className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-white text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] w-full md:w-auto shadow-sm cursor-pointer"
        style={{ backgroundColor: "#123C2D" }}
      >
        Talk with our team
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Secondary CTA — white background with thin border */}
      <button
        className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-sm font-semibold border transition-all duration-200 hover:bg-black/5 hover:scale-[1.02] active:scale-[0.98] w-full md:w-auto shadow-sm cursor-pointer"
        style={{
          color: "#1C1C1C",
          borderColor: "rgba(28,28,28,0.12)",
          backgroundColor: "#FFFFFF",
        }}
      >
        See how we help
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
