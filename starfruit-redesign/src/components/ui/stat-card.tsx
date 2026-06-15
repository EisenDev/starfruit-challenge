import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string | React.ReactNode;
  label: string;
  description?: string;
  align?: "left" | "center";
}

export default function StatCard({
  value,
  label,
  description,
  align = "left",
  className,
  ...props
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className
      )}
      {...props}
    >
      <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-green-brand dark:text-zinc-100">
        {value}
      </div>
      <span className="text-[10px] md:text-xs font-mono font-semibold uppercase tracking-wider text-text-brand/80 dark:text-zinc-400 mt-2">
        {label}
      </span>
      {description && (
        <span className="text-[10px] md:text-[11px] text-muted-brand mt-1 leading-normal">
          {description}
        </span>
      )}
    </div>
  );
}
