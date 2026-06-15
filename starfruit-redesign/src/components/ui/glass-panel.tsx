import React from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: "light" | "medium" | "dark";
}

export default function GlassPanel({
  children,
  intensity = "medium",
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border shadow-luxury-brand transition-all duration-300",
        // Light / semi-transparent overlays
        intensity === "light" &&
          "bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm border-white/30 dark:border-white/5",
        // Medium glassmorphism (default)
        intensity === "medium" &&
          "bg-white/70 dark:bg-zinc-950/75 backdrop-blur-md border-white/50 dark:border-white/10",
        // Dark theme glassmorphism (like our Promise banner)
        intensity === "dark" &&
          "bg-zinc-950/75 text-zinc-100 backdrop-blur-lg border-white/10 shadow-black/10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
