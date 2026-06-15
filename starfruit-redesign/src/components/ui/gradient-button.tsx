import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends React.ComponentProps<"button"> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}


export default function GradientButton({
  children,
  variant = "primary",
  className,
  ...props
}: GradientButtonProps) {
  return (
    <Button
      className={cn(
        "relative rounded-full font-mono text-[10px] md:text-xs uppercase tracking-widest px-6 py-5 md:px-8 md:py-6 h-auto font-medium transition-all duration-300 active:scale-[0.98]",
        variant === "primary" &&
          "bg-green-brand text-white hover:bg-green-brand/95 border-none shadow-md shadow-green-brand/10 hover:scale-[1.02]",
        variant === "secondary" &&
          "bg-transparent text-text-brand border border-orange-brand/50 hover:border-orange-brand hover:bg-orange-brand/5 hover:scale-[1.02] dark:text-zinc-200",
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}
