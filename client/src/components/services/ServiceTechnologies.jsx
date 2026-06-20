import React from "react";
import { motion } from "framer-motion";

export default function ServiceTechnologies({ service }) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20 text-center">
      <div className="mb-12">
        <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
          Tools & Technologies
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          We use modern, stable, and highly-scalable technology configurations to build projects.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
        {service.technologies.map((tech, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-card dark:bg-dsb-2/60 border border-border/50 hover:border-primary text-xs sm:text-sm font-bold text-foreground dark:text-gray-200 transition-all shadow-sm flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            {tech}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
