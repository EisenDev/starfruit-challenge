"use client";

import React from "react";

export default function HeroDescription() {
  return (
    <p
      className="text-[#565656] leading-relaxed max-w-[440px] text-center md:text-left mx-auto md:mx-0"
      style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)" }}
    >
      <span className="hidden md:inline">
        We help restaurants uncover hidden profits,
        simplify purchasing, and reduce operational stress
        {" "}— all without adding more work to your team.
      </span>
      <span className="inline md:hidden text-[13.5px] text-[#4F4F4F]">
        Uncover hidden profits through smarter purchasing, supplier intelligence, and operational visibility.
      </span>
    </p>
  );
}
