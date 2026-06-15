"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

const avatars = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120",
];

export default function HeroStats() {
  return (
    <div className="hidden md:flex items-center gap-5 w-full max-w-[520px]">
      {/* Left: Avatars + Stars + Rating text */}
      <div className="flex items-center gap-3">
        {/* Stacked avatars */}
        <div className="flex -space-x-2.5">
          {avatars.map((url, idx) => (
            <div
              key={idx}
              className="relative w-8 h-8 rounded-full overflow-hidden border-2"
              style={{ borderColor: "#F7F3EE" }}
            >
              <Image
                src={url}
                alt={`Operator ${idx + 1}`}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-0.5">
          {/* 5 individual stars */}
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-3.5 h-3.5"
                viewBox="0 0 20 20"
                fill="#D8923A"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[11px] font-medium" style={{ color: "#1C1C1C" }}>
            4.9/5 from 300+ restaurants
          </span>
        </div>
      </div>

      {/* Vertical line separator */}
      <div className="h-8 w-px bg-black/10 mx-1" />

      {/* Right: Shield + trust text */}
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full border border-[#2F6A52] flex items-center justify-center shrink-0"
          style={{ backgroundColor: "rgba(47,106,82,0.04)" }}
        >
          <ShieldCheck className="w-4.5 h-4.5" style={{ color: "#2F6A52" }} />
        </div>
        <span
          className="text-[11px] font-medium leading-snug"
          style={{ color: "#565656" }}
        >
          Trusted by operators
          <br />
          across North America
        </span>
      </div>
    </div>
  );
}
