import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string | React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}


export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 max-w-2xl",
        align === "center" && "items-center text-center mx-auto",
        className
      )}
      {...props}
    >
      {subtitle && (
        <span className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.18em] text-green-brand dark:text-zinc-400">
          {subtitle}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4.5xl lg:text-5xl font-light text-text-brand dark:text-zinc-100 leading-[1.1] tracking-tight">
        {title}
      </h2>
    </div>
  );
}
