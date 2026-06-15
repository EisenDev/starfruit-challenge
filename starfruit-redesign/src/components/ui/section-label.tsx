import React from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  showDash?: boolean;
}

export default function SectionLabel({ children, showDash = true, className, ...props }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[10px] md:text-xs font-semibold tracking-[0.18em] uppercase text-green-brand dark:text-zinc-300",
        className
      )}
      {...props}
    >
      {showDash && <span className="w-8 h-[1px] bg-green-brand/50 dark:bg-zinc-400" />}
      {children}
    </span>
  );
}
