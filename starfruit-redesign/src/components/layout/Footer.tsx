"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-cream-bg dark:bg-zinc-950 border-t border-charcoal-txt/5 dark:border-white/5 py-12 px-6">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display text-xl font-semibold text-green-primary dark:text-zinc-100 tracking-tight">
            Starfruit<span className="text-orange-brand italic font-normal">Express</span>
          </span>
          <p className="text-xs text-muted-foreground mt-1 font-sans">
            Delivering margin security and supply chain clarity to luxury dining.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-[11px] font-mono tracking-wider uppercase text-charcoal-txt/65 dark:text-zinc-400">
          <a
            href="file:///home/eisen/starfruit/starfruit-redesign/docs/README.md"
            className="hover:text-green-primary dark:hover:text-white transition-colors"
          >
            Documentation Index
          </a>
          <a
            href="file:///home/eisen/starfruit/starfruit-redesign/docs/DESIGN_SYSTEM.md"
            className="hover:text-green-primary dark:hover:text-white transition-colors"
          >
            Design System Specs
          </a>
          <a
            href="file:///home/eisen/starfruit/starfruit-redesign/docs/SUBMISSION_NOTES.md"
            className="hover:text-green-primary dark:hover:text-white transition-colors"
          >
            Submission Notes
          </a>
        </div>

        <span className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">
          © {new Date().getFullYear()} Starfruit Corp.
        </span>
      </div>
    </footer>
  );
}
