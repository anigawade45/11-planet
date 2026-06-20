import React from "react";
import { motion } from "framer-motion";
import { IndianRupee } from "lucide-react";

export default function ServicePricing({ service, handleContactClick }) {
  return (
    <section id="pricing-section" className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
          Investment Overview
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Transparent pricing frameworks aligned with project scope and specific outcomes.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="unified-card max-w-3xl mx-auto p-6 md:p-12 dark:bg-linear-to-br dark:from-primary/10 dark:to-accent/10 backdrop-blur-md border border-primary/30 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="space-y-4 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start text-primary">
            <IndianRupee className="w-6 h-6" />
            <span className="font-black uppercase tracking-widest text-sm">Flexible Billing</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black">Project-Based Pricing</h3>
          <p className="text-sm md:text-base text-muted-foreground max-w-md">
            {service.pricing} Note: Final quotes are calculated during scoping based on database entities, sensor nodes, page counts, or consulting hours.
          </p>
        </div>

        <button
          onClick={handleContactClick}
          className="w-full md:w-auto px-8 py-4 bg-white !text-primary dark:bg-primary dark:!text-primary-foreground font-black rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-md hover:bg-white/90 dark:hover:bg-primary/90 shrink-0 border border-transparent"
        >
          Request Details
        </button>
      </motion.div>
    </section>
  );
}
