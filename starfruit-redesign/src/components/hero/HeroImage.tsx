"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { scaleReveal } from "./HeroMotion";

export default function HeroImage() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-[32px] overflow-hidden border border-border/40 shadow-luxury-brand bg-zinc-200 dark:bg-zinc-800">
      {/* Editorial inner overlay border */}
      <div className="absolute inset-4 border border-white/20 z-10 pointer-events-none rounded-[20px]" />

      {/* Warm ambient gradient to match the sunset */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10" />

      <motion.div
        variants={scaleReveal}
        initial="hidden"
        animate="visible"
        className="w-full h-full relative"
      >
        <Image
          src="/home_hero_bg.png"
          alt="Starfruit Express Culinary Sourcing Backdrop"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

      </motion.div>
    </div>
  );
}

