import React from "react";
import { motion } from "framer-motion";

export default function ServiceOverview({ service, ServiceIcon }) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <ServiceIcon className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight">
              Service Overview
            </h2>
          </div>
          <p className="text-base md:text-xl text-foreground/80 dark:text-muted-foreground leading-relaxed">
            {service.overview}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          {/* Visual Overview Info Box (unified-card pattern) */}
          <div className="unified-card p-8 bg-card dark:bg-dsb-2/40 backdrop-blur-md border border-border/30 hover:border-primary/50 transition-colors shadow-lg">
            <h4 className="text-xl font-bold mb-4 tracking-tight">Scope & Operations</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border/10 pb-2">
                <span className="text-muted-foreground text-sm font-semibold">Category</span>
                <span className="font-bold text-foreground capitalize">{service.category}</span>
              </div>
              <div className="flex items-center justify-between border-b border-border/10 pb-2">
                <span className="text-muted-foreground text-sm font-semibold">Delivery Time</span>
                <span className="font-bold text-foreground">Flexible Sprints</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm font-semibold">Tech Setup</span>
                <span className="font-bold text-foreground">Modern / Production-Ready</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
