import React from "react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface FloatingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  value: string;
  description: string;
  iconBgColor?: string;
}

export default function FloatingCard({
  icon,
  value,
  description,
  iconBgColor = "bg-green-brand/10 text-green-brand",
  className,
  ...props
}: FloatingCardProps) {
  return (
    <Card
      className={cn(
        "w-[230px] p-4 flex items-start gap-4 bg-white/80 dark:bg-zinc-950/85 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-luxury-brand rounded-[16px] hover:border-green-brand/20 transition-all duration-300 pointer-events-auto",
        className
      )}
      {...props}
    >

      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", iconBgColor)}>
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-base font-semibold tracking-tight text-text-brand dark:text-zinc-100">
          {value}
        </span>
        <span className="text-[11px] text-muted-brand leading-normal font-sans mt-0.5 max-w-[140px]">
          {description}
        </span>
      </div>
    </Card>
  );
}
