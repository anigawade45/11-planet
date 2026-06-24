import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";

export default function ServiceFAQ({ service }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="relative z-10 max-w-3xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary shrink-0" />
          <span>Frequently Asked Questions</span>
        </h2>
      </div>

      <div className="space-y-4">
        {service.faq.map((item, i) => {
          const isOpen = openFaq === i;
          return (
            <div
              key={i}
              className="border border-border/30 rounded-xl overflow-hidden bg-card/35 transition-colors duration-300"
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left text-base md:text-lg font-bold text-foreground hover:bg-primary/5 transition-colors focus:outline-none"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="p-5 border-t border-border/10 text-sm md:text-base text-foreground/80 dark:text-muted-foreground leading-relaxed bg-muted/10">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
