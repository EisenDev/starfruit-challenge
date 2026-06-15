import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar />
      <main className="flex-grow">
        <Hero />
      </main>
    </div>
  );
}
