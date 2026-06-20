import React from "react";
import { ArrowRight } from "lucide-react";

export default function ServiceCTA({ handleContactClick }) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="unified-card relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-20 bg-linear-to-r from-primary to-accent border-none text-white text-center flex flex-col items-center justify-center">
        {/* Accent lighting effect */}
        <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%) pointer-events-none" />

        <h2 className="text-3xl md:text-6xl font-black mb-6 tracking-tight relative z-10">
          Ready to Build Your Project?
        </h2>
        <p className="text-base md:text-xl text-white/85 max-w-xl mx-auto mb-10 relative z-10 font-medium">
          Contact us today to coordinate, scope requirements, and kickstart development on a production-ready solution.
        </p>

        <button
          onClick={handleContactClick}
          className="px-10 py-5 bg-white !text-dsb-1 text-base md:text-lg font-black rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-300 relative z-10 flex items-center gap-3"
        >
          Get Started <ArrowRight className="w-5 h-5 !text-dsb-1" />
        </button>
      </div>
    </section>
  );
}
