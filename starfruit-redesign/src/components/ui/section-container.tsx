import React from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function SectionContainer({ children, className, ...props }: SectionContainerProps) {
  return (
    <section
      className={cn(
        "w-full py-16 md:py-24 px-6 flex justify-center bg-transparent",
        className
      )}
      {...props}
    >
      <div className="w-full max-w-[1440px] mx-auto">
        {children}
      </div>
    </section>
  );
}
