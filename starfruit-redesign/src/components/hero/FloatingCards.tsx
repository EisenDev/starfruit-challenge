"use client";

import React from "react";
import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Clock, ShieldCheck } from "lucide-react";

interface CardData {
  icon: React.ReactNode;
  value: string;
  description: string;
  iconBg: string;
  iconColor: string;
  iconBorder: string;
  position: { top: string; left: string };
}

const cards: CardData[] = [
  {
    icon: <DollarSign className="w-5 h-5" />,
    value: "$10M+",
    description: "in hidden profits found for clients",
    iconBg: "rgba(47, 106, 82, 0.08)",
    iconColor: "#2F6A52",
    iconBorder: "rgba(47, 106, 82, 0.12)",
    position: { top: "20%", left: "46.5%" }, // Card 1 (top)
  },
  {
    icon: <ShoppingBag className="w-5 h-5" />,
    value: "1,000+",
    description: "restaurants served",
    iconBg: "rgba(216, 146, 58, 0.08)",
    iconColor: "#D8923A",
    iconBorder: "rgba(216, 146, 58, 0.12)",
    position: { top: "36%", left: "42.5%" }, // Card 2
  },
  {
    icon: <Clock className="w-5 h-5" />,
    value: "100+",
    description: "hours saved per location / year",
    iconBg: "rgba(47, 106, 82, 0.08)",
    iconColor: "#2F6A52",
    iconBorder: "rgba(47, 106, 82, 0.12)",
    position: { top: "52%", left: "40.5%" }, // Card 3
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    value: "Built on",
    description: "real conversations with operators",
    iconBg: "rgba(216, 146, 58, 0.08)",
    iconColor: "#D8923A",
    iconBorder: "rgba(216, 146, 58, 0.12)",
    position: { top: "68%", left: "44.5%" }, // Card 4 (bottom)
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function FloatingCards() {
  return (
    <>
      {/* ========================================================================= */}
      {/* DESKTOP LAYOUT (Visible on md and up)                                     */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
        {/* SVG dotted path */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
        >
          <motion.path
            d="M 18 82 C 32 82, 45 78, 46.5 73.5 C 48.5 67, 40.5 61, 42.5 56.5 C 44.5 51.5, 43 44, 44.5 39.5 C 46 35, 47 27, 48.5 22.5 C 50 17.5, 54.5 12.5, 56.5 11"
            stroke="#D8923A"
            strokeWidth="0.12"
            strokeDasharray="0.4 0.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.65 }}
            transition={{ duration: 2.2, ease, delay: 0.3 }}
          />
        </svg>

        {/* Paper airplane at top of path */}
        <motion.div
          className="absolute"
          style={{ top: "9.5%", left: "56%" }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5, ease }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="white"
            className="drop-shadow-md rotate-[35deg]"
          >
            <path
              d="M22 2L11 13"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 2L15 22L11 13L2 9L22 2Z"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="white"
            />
          </svg>
        </motion.div>

        {/* Stats Cards along the curve */}
        {cards.map((card, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-auto"
            style={card.position}
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.15, duration: 0.8, ease }}
          >
            <motion.div
              animate={{ y: i % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }}
              transition={{
                duration: 5 + i * 0.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              <div
                className="w-[210px] flex items-start gap-3.5 p-3.5 rounded-2xl"
                style={{
                  background: "rgba(255, 255, 255, 0.82)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow: "0 6px 30px rgba(0, 0, 0, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.6)",
                }}
              >
                {/* Circular Icon Wrapper */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: card.iconBg,
                    color: card.iconColor,
                    borderColor: card.iconBorder,
                  }}
                >
                  {card.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col min-w-0">
                  <span
                    className="font-sans font-bold text-sm leading-tight"
                    style={{ color: "#1C1C1C" }}
                  >
                    {card.value}
                  </span>
                  <span
                    className="text-[11px] leading-snug mt-0.5"
                    style={{ color: "#565656" }}
                  >
                    {card.description}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Bottom-right Promise Badge */}
        <motion.div
          className="absolute bottom-6 right-6 pointer-events-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7, ease }}
        >
          <div
            className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl"
            style={{
              background: "rgba(18, 48, 36, 0.88)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
              minWidth: "240px",
            }}
          >
            {/* Heartbeat EKG Pulse Icon in Green Circle */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#2F6A52" }}
            >
              <svg
                width="18"
                height="18"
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
                className="text-[8px] font-mono tracking-widest uppercase mb-0.5"
                style={{ color: "#D8923A" }}
              >
                OUR PROMISE
              </span>
              <span className="text-[13px] font-bold text-white leading-tight">
                The Restaurant's Ally
              </span>
              <span className="text-[11px] mt-0.5" style={{ color: "#A3E2C9" }}>
                We only get paid when you profit.
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE LAYOUT (Visible on screens smaller than md)                         */}
      {/* ========================================================================= */}
      <div className="w-full flex flex-col gap-6 px-6 mt-8 md:hidden pointer-events-auto">
        {/* Stats Cards 2x2 Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 border border-black/5 shadow-sm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: card.iconBg,
                  color: card.iconColor,
                  borderColor: card.iconBorder,
                }}
              >
                {React.cloneElement(card.icon as React.ReactElement<any>, {
                  className: "w-4 h-4",
                })}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-sans font-bold text-sm leading-tight text-[#1C1C1C]">
                  {card.value}
                </span>
                <span className="text-[10px] leading-snug text-[#565656] mt-0.5">
                  {card.description}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Promise Badge */}
        <motion.div
          className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border"
          style={{
            background: "rgba(18, 48, 36, 0.95)",
            borderColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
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
              className="text-[8px] font-mono tracking-widest uppercase mb-0.5"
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
        </motion.div>
      </div>
    </>
  );
}
