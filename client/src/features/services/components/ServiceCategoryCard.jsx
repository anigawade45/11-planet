import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceCategoryCard({ cat, index }) {
  const CatIcon = cat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between p-6 md:p-10 bg-card dark:bg-dsb-2/40 backdrop-blur-md rounded-[2.5rem] border-2 border-border/30 hover:border-primary transition-all duration-500 shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-primary/5"
    >
      <div>
        {/* Category Header */}
        <div className="flex items-start justify-between mb-8">
          <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${cat.color} border flex items-center justify-center`}>
            <CatIcon className="w-7 h-7" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            Domain {index + 1}
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-black mb-2 tracking-tight text-foreground dark:text-white">
          {cat.title}
        </h2>
        
        <p className="text-xs md:text-sm font-bold text-primary tracking-wide mb-6">
          {cat.tagline}
        </p>

        <p className="text-sm md:text-base text-foreground/80 dark:text-muted-foreground leading-relaxed mb-8 font-medium">
          {cat.description}
        </p>

        {/* Sample Service Items list */}
        <div className="space-y-3 mb-10">
          <h4 className="text-[10px] font-black tracking-widest text-foreground/60 dark:text-muted-foreground mb-2">Capabilities</h4>
          <div className="grid grid-cols-2 gap-2">
            {cat.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${cat.accent}`} />
                <span className="text-xs font-semibold text-foreground/80 dark:text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Link
        to={cat.path}
        onClick={() => window.scrollTo(0, 0)}
        className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-bold rounded-full transition-transform hover:scale-102 hover:shadow-lg shadow-primary/10 active:scale-98"
      >
        Explore Domain <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
}
