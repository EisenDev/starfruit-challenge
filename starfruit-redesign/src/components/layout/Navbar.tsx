"use client";

import React from "react";
import { Home, Layers, User, FileText, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full border-b"
      style={{
        backgroundColor: "rgba(18, 26, 22, 0.85)", // Dark forest-green/charcoal glassmorphism
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderColor: "rgba(255, 255, 255, 0.08)",
      }}
    >
      <div
        className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-12"
        style={{
          height: "80px",
        }}
      >
        {/* Left Side: Starfruit Express Logo + Sourcing Sub-label */}
        <div className="flex items-center gap-3">
          {/* Logo SVG Icon */}
          <div className="shrink-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 7.5 C18.5 7.5 17 12 15.5 13 C14 14 9.5 13.5 9 15 C8.5 16.5 12.5 19 12.5 20.5 C12.5 22 8.5 24.5 9 26 C9.5 27.5 14 27 15.5 28 C17 29 18.5 33.5 20 33.5 C21.5 33.5 23 29 24.5 28 C26 27 30.5 27.5 31 26 C31.5 24.5 27.5 22 27.5 20.5 C27.5 19 31.5 16.5 31 15 C30.5 13.5 26 14 24.5 13 C23 12 21.5 7.5 20 7.5 Z"
                fill="#D8923A"
                stroke="#E6A855"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M20 7 C21.2 4.2 24.5 3.5 26.5 4 C25.8 6.2 23.5 8.8 20.8 9.2 L20 7 Z"
                fill="#2F6A52"
              />
            </svg>
          </div>

          {/* Logo Typography Split */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-display font-semibold text-lg tracking-wide text-[#52B788] leading-none">
                Starfruit
              </span>
              <span className="font-sans text-[9px] font-bold text-[#D8923A] tracking-wider uppercase leading-none mt-1">
                Express
              </span>
            </div>

            {/* Vertical Line Separator */}
            <div className="hidden md:block h-6 w-px bg-white/10" />

            {/* Sub-label */}
            <div className="hidden md:flex flex-col font-mono text-[7px] leading-tight tracking-wider text-[#52B788] uppercase">
              <span>FOOD</span>
              <span>PROCUREMENT</span>
              <span>& LOGISTICS</span>
            </div>
          </div>
        </div>

        {/* Center: Navigation Links in Outline Boxes (Original layout) */}
        <nav className="hidden md:flex items-center gap-2">
          {/* Active HOME Item */}
          <a
            href="#hero"
            className="flex flex-col items-center justify-center w-[90px] h-[52px] rounded-lg border border-[#D8923A]/40 transition-all duration-200"
            style={{
              backgroundColor: "rgba(216,146,58,0.06)",
              color: "#D8923A",
            }}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span className="font-sans text-[9px] font-bold tracking-widest uppercase border-b border-[#D8923A] pb-0.5 leading-none">
              HOME
            </span>
          </a>

          {/* Other Items */}
          {[
            { label: "SOLUTIONS", icon: <Layers className="w-4 h-4" /> },
            { label: "ABOUT", icon: <User className="w-4 h-4" /> },
            { label: "BLOG", icon: <FileText className="w-4 h-4" /> },
          ].map((item) => (
            <a
              key={item.label}
              href={`#${item.label.toLowerCase()}`}
              className="flex flex-col items-center justify-center w-[90px] h-[52px] rounded-lg border border-white/5 text-white/60 hover:text-white hover:border-white/15 hover:bg-white/5 transition-all duration-200"
            >
              {item.icon}
              <span className="font-sans text-[9px] font-bold tracking-widest uppercase mt-0.5 leading-none">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        {/* Right Side: Contact CTA Button */}
        <button
          className="hidden md:inline-flex items-center justify-center rounded-lg border transition-all duration-200 hover:bg-[#1C4E3A]/45 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            backgroundColor: "rgba(18, 48, 36, 0.75)",
            borderColor: "#2F6A52",
          }}
        >
          {/* Left Text */}
          <div className="flex flex-col items-start px-4 py-2 text-left">
            <span className="font-mono text-[7px] tracking-wider text-[#6C8C7A] uppercase leading-none mb-1">
              FREE CONSULTATION
            </span>
            <span className="font-sans text-[11px] font-bold text-white tracking-wide leading-none">
              CONTACT US
            </span>
          </div>

          {/* Right Arrow block */}
          <div
            className="h-full border-l px-3 flex items-center justify-center self-stretch"
            style={{ borderColor: "#2F6A52" }}
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D8923A]" />
          </div>
        </button>

        {/* Mobile: Hamburger Menu Icon */}
        <div className="md:hidden flex items-center">
          <button className="text-white hover:text-[#52B788] transition-colors p-2 rounded-lg border border-white/10 bg-white/5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
