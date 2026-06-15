"use client";

import React from "react";
import Image from "next/image";
import { Building2, Coins, Clock, ShieldCheck, Star } from "lucide-react";
import HeroHeadline from "./HeroHeadline";
import HeroDescription from "./HeroDescription";
import HeroActions from "./HeroActions";
import HeroStats from "./HeroStats";
import FloatingCards from "./FloatingCards";
import { StaggerContainer, RevealUp, ScrollReveal } from "./HeroMotion";

const avatars = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120",
];

const statsData = [
  {
    number: "1,000+",
    numberColor: "#2F6A52",
    label: (
      <>
        <span className="font-bold text-[#2F6A52] not-italic">restaurants</span>{" "}
        <span className="italic">we've learned from and counting</span>
      </>
    ),
  },
  {
    number: "$10M+",
    numberColor: "#D8923A",
    label: (
      <>
        <span className="font-bold text-[#D8923A] not-italic">profits</span>{" "}
        <span className="italic">we have uncovered for clients</span>
      </>
    ),
  },
  {
    number: "100+",
    numberColor: "#D8923A",
    label: (
      <>
        <span className="font-bold text-[#2F6A52] not-italic">hours saved</span>{" "}
        <span className="italic">per year for operators like you</span>
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden min-h-screen flex flex-col justify-between"
      style={{
        backgroundColor: "#F7F3EE",
      }}
    >
      {/* Upper Split Section */}
      <div className="relative w-full flex-grow flex flex-col md:flex-row min-h-[calc(100vh-220px)]">
        {/* Restaurant Sunset Image — top of page on mobile, absolute on desktop */}
        <div
          className="relative w-full h-[380px] md:absolute md:inset-y-0 md:right-0 md:left-[42%] md:h-full order-1 md:order-none shrink-0"
        >
          <Image
            src="/home_hero_bg.png"
            alt="Starfruit Express Luxury Dining"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-left"
          />
          {/* Gradient fade — left edge of photo blends into cream (Desktop only) */}
          <div
            className="hidden md:block absolute inset-y-0 left-0 w-[240px] pointer-events-none"
            style={{
              background: "linear-gradient(to right, #F7F3EE, transparent)",
            }}
          />
          {/* Gradient fade — bottom edge subtle darkening (Desktop only) */}
          <div
            className="hidden md:block absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.2), transparent)",
            }}
          />

          {/* Restaurant's Ally Floating Card on Mobile */}
          <div
            className="absolute bottom-12 left-6 z-20 md:hidden flex items-center gap-3 px-4 py-3.5 rounded-2xl border"
            style={{
              background: "rgba(18, 32, 26, 0.8)",
              borderColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              minWidth: "220px",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
            }}
          >
            {/* Heart Shield Icon */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-[#2F6A52]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M12 14.5s-2-1.5-2-3a1 1 0 0 1 2 0 1 1 0 0 1 2 0c0 1.5-2 3-2 3z" fill="white" stroke="none" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white leading-tight">
                Restaurant's Ally
              </span>
              <span className="text-[9px] text-[#A3E2C9] leading-tight mt-0.5">
                We only get paid when you profit.
              </span>
            </div>
          </div>

          {/* Promise Badge — floats bottom-right on desktop */}
          <div
            className="hidden md:flex absolute md:bottom-6 md:right-6 z-20 items-center gap-3.5 px-4 py-3.5 rounded-2xl border"
            style={{
              background: "rgba(18, 48, 36, 0.9)",
              borderColor: "rgba(255, 255, 255, 0.08)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
              minWidth: "220px",
            }}
          >
            {/* Heartbeat EKG Pulse Icon in Green Circle */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#2F6A52" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12h3l3.5-7.5L12 20l3.5-11.5L19 12h3" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span
                className="text-[7px] font-mono tracking-widest uppercase mb-0.5"
                style={{ color: "#D8923A" }}
              >
                OUR PROMISE
              </span>
              <span className="text-xs font-bold text-white leading-tight">
                The Restaurant's Ally
              </span>
              <span className="text-[10px]" style={{ color: "#A3E2C9" }}>
                We only get paid when you profit.
              </span>
            </div>
          </div>
        </div>

        {/* Floating cards + SVG path overlay (Desktop only) */}
        <div className="hidden md:block">
          <FloatingCards />
        </div>

        {/* Left column content — editorial copy (sits below image on mobile) */}
        <div className="relative z-10 flex flex-col justify-center items-center md:items-start w-full md:w-[42%] md:max-w-[42%] px-6 pt-10 pb-12 md:pl-[clamp(24px,5vw,80px)] md:pr-[40px] md:pt-[140px] md:pb-[50px] order-2 md:order-none mt-[-32px] md:mt-0 rounded-t-[32px] md:rounded-none bg-[#F7F3EE] md:bg-transparent bg-gradient-glow md:bg-none">
          <StaggerContainer>
            {/* Eyebrow + Headline */}
            <RevealUp>
              <HeroHeadline />
            </RevealUp>

            {/* Description */}
            <RevealUp>
              <div className="mt-6">
                <HeroDescription />
              </div>
            </RevealUp>

            {/* CTAs */}
            <RevealUp>
              <div className="mt-8">
                <HeroActions />
              </div>
            </RevealUp>

            {/* Trust row (Mobile Card - shown only on mobile) */}
            <RevealUp>
              <div className="mt-8 md:hidden w-full max-w-[340px] bg-[#F2ECE1]/50 border border-black/5 p-4 rounded-[20px] flex flex-col gap-2.5 mx-auto">
                <div className="flex items-center gap-0.5 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D8923A] stroke-none" />
                  ))}
                </div>
                <div className="flex items-center gap-3 justify-center">
                  <div className="flex -space-x-2.5">
                    {avatars.map((url, idx) => (
                      <div
                        key={idx}
                        className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#FAF6F0]"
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
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-[#1C1C1C] leading-none">1,000+</span>
                    <span className="text-[10px] text-[#666666] mt-1 leading-none">Trusted operators and counting</span>
                  </div>
                </div>
              </div>
            </RevealUp>

            {/* 4-Column Stats Card (Mobile only) */}
            <RevealUp>
              <div className="mt-6 md:hidden w-full max-w-[340px] bg-[#FAF6F0]/80 border border-black/5 rounded-[20px] p-3.5 mx-auto grid grid-cols-4 divide-x divide-black/10">
                {/* Col 1 */}
                <div className="flex flex-col items-center text-center px-1">
                  <Building2 className="w-5 h-5 text-[#565656] mb-1.5" />
                  <span className="text-xs font-bold text-[#2F6A52] leading-none">1,000+</span>
                  <span className="text-[7.5px] text-[#767676] mt-1 leading-tight font-medium">Restaurants served</span>
                </div>
                {/* Col 2 */}
                <div className="flex flex-col items-center text-center px-1">
                  <Coins className="w-5 h-5 text-[#565656] mb-1.5" />
                  <span className="text-xs font-bold text-[#2F6A52] leading-none">$10M+</span>
                  <span className="text-[7.5px] text-[#767676] mt-1 leading-tight font-medium">Saved for restaurants</span>
                </div>
                {/* Col 3 */}
                <div className="flex flex-col items-center text-center px-1">
                  <Clock className="w-5 h-5 text-[#565656] mb-1.5" />
                  <span className="text-xs font-bold text-[#2F6A52] leading-none">100+</span>
                  <span className="text-[7.5px] text-[#767676] mt-1 leading-tight font-medium">Hours saved per operator</span>
                </div>
                {/* Col 4 */}
                <div className="flex flex-col items-center text-center px-1">
                  <ShieldCheck className="w-5 h-5 text-[#565656] mb-1.5" />
                  <span className="text-xs font-bold text-[#2F6A52] leading-none">98%</span>
                  <span className="text-[7.5px] text-[#767676] mt-1 leading-tight font-medium">Customer retention</span>
                </div>
              </div>
            </RevealUp>

            {/* Trust row (Desktop only) */}
            <RevealUp>
              <div className="mt-8 hidden md:block">
                <HeroStats />
              </div>
            </RevealUp>
          </StaggerContainer>
        </div>
      </div>

      {/* Bottom Full-Width Stats Bar (Desktop only) */}
      <ScrollReveal>
        <div className="hidden md:block w-full bg-[#F7F3EE] border-t border-[#1C1C1C]/10 py-12 px-6 md:px-[clamp(24px,5vw,80px)] relative z-20">
          <div className="max-w-[1300px] mx-auto flex flex-col items-center">
            {/* Horizontal Stats Row on Desktop */}
            <div className="w-full flex flex-row items-center justify-around gap-6">
              {statsData.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6"
                >
                  {/* Large accessible numbers */}
                  <span
                    className="font-display font-bold text-7xl tracking-tight leading-none shrink-0"
                    style={{ color: stat.numberColor }}
                  >
                    {stat.number}
                  </span>

                  {/* Thicker vertical separator (Desktop only) */}
                  <div className="h-16 w-[2px] bg-black/15 shrink-0" />

                  {/* Larger readable label blocks */}
                  <div className="font-display text-lg text-[#333333] font-medium leading-relaxed">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Large accessible Footer tag under stats */}
            <div className="flex justify-center items-center mt-10 text-sm text-[#767676] font-display">
              <span className="italic">Built on </span>
              <span className="text-[#D8923A] font-bold italic ml-1">real conversations</span>
              <span className="text-[#D8923A]/50 font-bold px-3">·</span>
              <span className="text-[#D8923A] font-bold text-xs tracking-wider uppercase font-sans">operator conversations</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
