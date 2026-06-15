"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { itemVariants } from "./HeroAnimations";

export default function HeroContent() {
  return (
    <div className="flex flex-col justify-center max-w-xl">
      {/* Category Monospace Badge */}
      <motion.div variants={itemVariants} className="mb-6 self-start">
        <Badge className="bg-green-primary/10 hover:bg-green-primary/10 text-green-primary border border-green-primary/20 dark:bg-green-primary/30 dark:text-zinc-200 dark:border-white/10 px-3 py-1 font-mono text-[10px] tracking-widest uppercase">
          <Sparkles className="w-3 h-3 mr-1.5 inline text-orange-brand" />
          The Sourcing Operating System
        </Badge>
      </motion.div>

      {/* Main Luxury Header */}
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-charcoal-txt dark:text-zinc-100 leading-[1.08] tracking-tight"
      >
        Intelligence <br />
        <span className="font-normal italic text-green-primary dark:text-green-400">
          That Feeds Profit.
        </span>
      </motion.h1>

      {/* Editorial Description */}
      <motion.p
        variants={itemVariants}
        className="mt-6 text-sm md:text-base text-muted-foreground leading-relaxed font-sans max-w-md"
      >
        Consolidate your supplier order pipelines, automatically audit invoices for hidden overcharges, and guarantee cold-chain arrivals with premium logistics built for fine dining.
      </motion.p>

      {/* Actions / Buttons */}
      <motion.div
        variants={itemVariants}
        className="mt-8 flex flex-wrap gap-4 items-center"
      >
        <Button className="bg-green-primary text-white hover:bg-green-primary/95 hover:scale-[1.01] active:scale-[0.99] border-none font-mono text-xs uppercase tracking-wider px-6 py-5 rounded-none shadow-lg shadow-green-primary/15 transition-all duration-300">
          Optimize Sourcing
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
        <Button
          variant="outline"
          className="border-charcoal-txt/15 text-charcoal-txt hover:bg-charcoal-txt/5 dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white/5 font-mono text-xs uppercase tracking-wider px-6 py-5 rounded-none transition-all duration-300"
        >
          View System Demo
        </Button>
      </motion.div>
    </div>
  );
}
