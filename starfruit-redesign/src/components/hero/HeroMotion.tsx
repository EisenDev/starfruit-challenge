"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

// Premium cubic-bezier easing curve for luxury interfaces (similar to GSAP Power4.out)
export const easePremium = [0.16, 1, 0.3, 1] as const;

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const revealUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.1,
      ease: easePremium,
    },
  },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.8,
      ease: easePremium,
    },
  },
};

interface MotionWrapperProps {
  children: React.ReactNode;
}

export function StaggerContainer({ children }: MotionWrapperProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-start w-full"
    >
      {children}
    </motion.div>
  );
}

export function RevealUp({ children }: MotionWrapperProps) {
  return <motion.div variants={revealUp}>{children}</motion.div>;
}

export function ScrollReveal({ children }: MotionWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: easePremium }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
