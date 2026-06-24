import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import ShinyText from '@/components/ShinyText';

export default function ServiceHero({ service, handleContactClick }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-12 md:pb-24 text-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center justify-center max-w-4xl mx-auto"
      >
        {/* Service Category Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-4 sm:mb-6 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] sm:text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{service.category} Service</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 sm:mb-6 tracking-tight text-foreground dark:text-white leading-tight"
        >
          {service.title}
        </motion.h1>

        {/* Tagline / Subtitle */}
        <motion.div variants={itemVariants} className="max-w-2xl mx-auto mb-6 sm:mb-10">
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
            <ShinyText
              text={service.tagline}
              disabled={false}
              speed={3.5}
              className="inline-block text-base sm:text-lg md:text-xl"
            />
          </p>
        </motion.div>

        {/* Call To Action Buttons & Pricing Overview */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full"
        >
          <button
            onClick={handleContactClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-primary text-primary-foreground text-sm sm:text-base font-bold rounded-full shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-primary/20"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              const element = document.getElementById("pricing-section");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 bg-transparent border border-border/60 hover:border-foreground rounded-full text-sm sm:text-base font-bold transition-all duration-300"
          >
            View Pricing Details
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
