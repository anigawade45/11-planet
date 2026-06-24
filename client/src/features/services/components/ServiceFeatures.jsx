import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function ServiceFeatures({ service }) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
          Key Features & Capabilities
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Explore the core specifications and features that make this service highly effective.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {service.features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group unified-card p-5 sm:p-6 md:p-8 bg-card dark:bg-dsb-2/30 border border-border/30 hover:border-primary hover:scale-[1.02] hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_15px_30px_rgba(0,224,255,0.05)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-foreground transition-colors group-hover:text-primary">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
